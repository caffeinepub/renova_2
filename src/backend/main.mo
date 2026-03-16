import Map "mo:core/Map";
import Set "mo:core/Set";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import List "mo:core/List";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Order "mo:core/Order";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  module UserRole {
    public func compare(role1 : UserRole, role2 : UserRole) : Order.Order {
      switch (role1, role2) {
        case (#mentor, #mentor) { #equal };
        case (#mentor, _) { #greater };
        case (#parent, #mentor) { #less };
        case (#parent, #parent) { #equal };
        case (#parent, #kid) { #greater };
        case (#kid, #kid) { #equal };
        case (#kid, _) { #less };
      };
    };
  };

  module ActivitySession {
    type ActivitySession = {
      id : Nat;
      activityType : ActivityType;
      title : Text;
      description : Text;
      scheduledAt : Int;
      maxParticipants : Nat;
      availableSlots : Nat;
      isPublic : Bool;
      status : SessionStatus;
      creatorId : Principal;
      participantIds : [Principal];
      waitingList : [Principal];
    };

    public func compareByScheduledAt(session1 : ActivitySession, session2 : ActivitySession) : Order.Order {
      Int.compare(session1.scheduledAt, session2.scheduledAt);
    };
  };

  type UserId = Principal;

  public type UserRole = {
    #parent;
    #kid;
    #mentor;
  };

  public type UserProfile = {
    id : UserId;
    username : Text;
    role : UserRole;
    bio : ?Text;
    interests : ?[Text];
    avatarUrl : ?Text;
    parentInfo : ?ParentDetails;
    kidInfo : ?KidDetails;
    mentorInfo : ?MentorDetails;
  };

  public type ParentDetails = {
    numChildren : Nat;
    occupation : Text;
    parentingPhilosophy : ?Text;
  };

  public type KidDetails = {
    age : Nat;
    favoriteActivities : ?[Text];
    learningGoals : ?[Text];
  };

  public type MentorDetails = {
    expertise : [Text];
    yearsExperience : Nat;
    certifications : [Text];
    bio : ?Text;
  };

  public type Message = {
    senderId : UserId;
    recipientId : UserId;
    content : Text;
    timestamp : Int;
    read : Bool;
    messageId : Nat;
  };

  public type ForumPost = {
    authorId : UserId;
    content : Text;
    isAnonymous : Bool;
    category : UserRole;
    createdAt : Int;
    upvotes : [UserId];
    downvotes : [UserId];
    postId : Nat;
  };

  public type ActivityType = {
    #dance;
    #games;
    #singing;
    #movies;
  };

  public type SessionStatus = {
    #pending;
    #active;
    #completed;
    #cancelled;
  };

  public type ActivitySession = {
    id : Nat;
    activityType : ActivityType;
    title : Text;
    description : Text;
    scheduledAt : Int;
    maxParticipants : Nat;
    availableSlots : Nat;
    isPublic : Bool;
    status : SessionStatus;
    creatorId : Principal;
    participantIds : [Principal];
    waitingList : [Principal];
  };

  public type BookingStatus = {
    #pending;
    #confirmed;
    #cancelled;
    #waiting;
  };

  public type Booking = {
    userId : UserId;
    sessionId : Nat;
    status : BookingStatus;
    createdAt : Int;
    comments : ?Text;
    bookingId : Nat;
  };

  public type ActivityDataType = {
    #drawing;
    #writing;
    #video;
    #audio;
    #photo;
    #quiz;
  };

  public type ActivityData = {
    kidId : UserId;
    dataType : ActivityDataType;
    content : Text;
    mentorReviewed : Bool;
    sharedWithParent : Bool;
    timestamp : Int;
    activityId : Nat;
  };

  public type Permission = {
    featureName : Text;
    enabled : Bool;
    targetUserId : UserId;
    updatedBy : Principal;
    updatedAt : Int;
    permissionId : Nat;
  };

  public type Error = Text;

  let userProfiles = Map.empty<UserId, UserProfile>();
  let messages = Map.empty<Nat, Message>();
  let forumPosts = Map.empty<Nat, ForumPost>();
  let activitySessions = Map.empty<Nat, ActivitySession>();
  let bookings = Map.empty<Nat, Booking>();
  let activityData = Map.empty<Nat, ActivityData>();
  let permissions = Map.empty<Nat, Permission>();
  let participants = Map.empty<Nat, Set.Set<UserId>>();

  var nextMessageId = 1;
  var nextPostId = 1;
  var nextSessionId = 1;
  var nextActivityId = 1;
  var nextPermissionId = 1;
  var nextBookingId = 1;

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Helper function to check if caller is a mentor
  private func isMentor(userId : Principal) : Bool {
    switch (userProfiles.get(userId)) {
      case (null) { false };
      case (?profile) {
        switch (profile.role) {
          case (#mentor) { true };
          case (_) { false };
        };
      };
    };
  };

  // Helper function to check if caller is a parent
  private func isParent(userId : Principal) : Bool {
    switch (userProfiles.get(userId)) {
      case (null) { false };
      case (?profile) {
        switch (profile.role) {
          case (#parent) { true };
          case (_) { false };
        };
      };
    };
  };

  // Helper function to check if caller is a kid
  private func isKid(userId : Principal) : Bool {
    switch (userProfiles.get(userId)) {
      case (null) { false };
      case (?profile) {
        switch (profile.role) {
          case (#kid) { true };
          case (_) { false };
        };
      };
    };
  };

  public shared ({ caller }) func registerUser(role : UserRole, username : Text, bio : ?Text, avatarUrl : ?Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can register");
    };

    let userId = caller;
    if (userProfiles.containsKey(userId)) {
      Runtime.trap("User already exists");
    };

    let userProfile : UserProfile = {
      id = userId;
      role;
      username;
      bio;
      avatarUrl;
      interests = null;
      parentInfo = null;
      kidInfo = null;
      mentorInfo = null;
    };

    userProfiles.add(userId, userProfile);
  };

  public shared ({ caller }) func updateUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can update profiles");
    };

    let userId = caller;
    if (not userProfiles.containsKey(userId)) {
      Runtime.trap("User not found");
    };

    // Users can only update their own profile, unless they are a mentor
    if (profile.id != userId and not isMentor(caller)) {
      Runtime.trap("Unauthorized: Can only update your own profile");
    };

    userProfiles.add(profile.id, profile);
  };

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can view profiles");
    };
    userProfiles.get(caller);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can save profiles");
    };
    
    // Ensure the profile ID matches the caller
    if (profile.id != caller) {
      Runtime.trap("Unauthorized: Profile ID must match caller");
    };
    
    userProfiles.add(caller, profile);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can view profiles");
    };

    // Users can view their own profile or mentors can view any profile
    if (caller != user and not isMentor(caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile unless you are a mentor");
    };

    switch (userProfiles.get(user)) {
      case (null) { Runtime.trap("User profile does not exist") };
      case (?profile) { profile };
    };
  };

  public shared ({ caller }) func sendMessage(recipientId : Principal, content : Text) : async Message {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can send messages");
    };

    if (not userProfiles.containsKey(caller)) {
      Runtime.trap("Sender profile does not exist");
    };

    if (not userProfiles.containsKey(recipientId)) {
      Runtime.trap("Recipient does not exist");
    };

    let messageId = nextMessageId;
    nextMessageId += 1;

    let messageObj : Message = {
      senderId = caller;
      recipientId;
      content;
      timestamp = Time.now();
      read = false;
      messageId;
    };
    messages.add(messageId, messageObj);
    messageObj;
  };

  public query ({ caller }) func getMessages() : async [Message] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can view messages");
    };

    // Users can only see messages they sent or received, mentors can see all
    messages.values().toArray().filter(func(msg) {
      isMentor(caller) or msg.senderId == caller or msg.recipientId == caller
    });
  };

  public shared ({ caller }) func createForumPost(content : Text, isAnonymous : Bool, category : UserRole) : async ForumPost {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can create forum posts");
    };

    if (not userProfiles.containsKey(caller)) {
      Runtime.trap("User does not exist");
    };

    let postId = nextPostId;
    nextPostId += 1;

    let postObj : ForumPost = {
      authorId = caller;
      content;
      isAnonymous;
      category;
      createdAt = Time.now();
      upvotes = [];
      downvotes = [];
      postId;
    };
    forumPosts.add(postId, postObj);
    postObj;
  };

  public query ({ caller }) func getForumPosts() : async [ForumPost] {
    // Anyone can view forum posts (including guests)
    forumPosts.values().toArray();
  };

  public shared ({ caller }) func deleteForumPost(postId : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can delete posts");
    };

    let post = switch (forumPosts.get(postId)) {
      case (null) { Runtime.trap("Post not found") };
      case (?post) { post };
    };

    // Only the author or a mentor can delete a post
    if (post.authorId != caller and not isMentor(caller)) {
      Runtime.trap("Unauthorized: Only the author or a mentor can delete this post");
    };

    forumPosts.remove(postId);
  };

  public shared ({ caller }) func createActivitySession(activityType : ActivityType, title : Text, description : Text, scheduledAt : Int, maxParticipants : Nat) : async ActivitySession {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can create activity sessions");
    };

    let sessionId = nextSessionId;
    nextSessionId += 1;

    let sessionObj : ActivitySession = {
      id = sessionId;
      activityType;
      title;
      description;
      scheduledAt;
      maxParticipants;
      availableSlots = maxParticipants;
      isPublic = true;
      status = #pending;
      creatorId = caller;
      participantIds = [];
      waitingList = [];
    };
    activitySessions.add(sessionId, sessionObj);
    sessionObj;
  };

  public query ({ caller }) func getAllActivitiesByType(activityType : ActivityType) : async [ActivitySession] {
    // Anyone can view public activity sessions
    activitySessions.values().toArray().filter(func(activity) { 
      activity.activityType == activityType and activity.isPublic 
    });
  };

  public shared ({ caller }) func joinActivitySession(sessionId : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can join sessions");
    };

    let userId = caller;
    let session = switch (activitySessions.get(sessionId)) {
      case (null) { Runtime.trap("Session not found") };
      case (?session) { session };
    };
    
    if (session.availableSlots == 0) {
      Runtime.trap("No available slots");
    };

    var alreadyJoined = false;
    for (participant in session.participantIds.values()) {
      if (participant == userId) {
        alreadyJoined := true;
      };
    };
    if (alreadyJoined) {
      Runtime.trap("Already joined this session");
    };

    let updatedParticipants = session.participantIds.concat([userId]);
    let updatedSession : ActivitySession = {
      session with
      availableSlots = session.availableSlots - 1;
      participantIds = updatedParticipants;
    };

    activitySessions.add(sessionId, updatedSession);
  };

  public shared ({ caller }) func createBooking(sessionId : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can create bookings");
    };

    if (not activitySessions.containsKey(sessionId)) {
      Runtime.trap("Session not found");
    };

    let bookingId = nextBookingId;
    nextBookingId += 1;
    let bookingObj : Booking = {
      userId = caller;
      sessionId;
      status = #pending;
      createdAt = Time.now();
      comments = null;
      bookingId;
    };
    bookings.add(bookingId, bookingObj);
  };

  public shared ({ caller }) func updateBookingStatus(bookingId : Nat, status : BookingStatus) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can update bookings");
    };

    let booking = switch (bookings.get(bookingId)) {
      case (null) { Runtime.trap("Booking not found") };
      case (?booking) { booking };
    };

    // Only the booking owner or a mentor can update the booking
    if (booking.userId != caller and not isMentor(caller)) {
      Runtime.trap("Unauthorized: Only the booking owner or a mentor can update this booking");
    };

    let updatedBooking : Booking = {
      booking with status = status;
    };
    bookings.add(bookingId, updatedBooking);
  };

  public shared ({ caller }) func updateActivityData(dataType : ActivityDataType, content : Text, sharedWithParent : Bool) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can update activity data");
    };

    // Only kids can create activity data
    if (not isKid(caller)) {
      Runtime.trap("Unauthorized: Only kids can create activity data");
    };

    let activityId = nextActivityId;
    nextActivityId += 1;
    let activityObj : ActivityData = {
      kidId = caller;
      dataType;
      content;
      mentorReviewed = false;
      sharedWithParent;
      timestamp = Time.now();
      activityId;
    };
    activityData.add(activityId, activityObj);
  };

  public query ({ caller }) func getActivityData() : async [ActivityData] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can view activity data");
    };

    // Mentors can see all activity data
    if (isMentor(caller)) {
      return activityData.values().toArray();
    };

    // Kids can see their own activity data
    if (isKid(caller)) {
      return activityData.values().toArray().filter(func(data) {
        data.kidId == caller
      });
    };

    // Parents can only see activity data that has been reviewed and shared with them
    if (isParent(caller)) {
      return activityData.values().toArray().filter(func(data) {
        data.mentorReviewed and data.sharedWithParent
      });
    };

    // Default: no access
    [];
  };

  public shared ({ caller }) func reviewActivityData(activityId : Nat, sharedWithParent : Bool) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can review activity data");
    };

    // Only mentors can review activity data
    if (not isMentor(caller)) {
      Runtime.trap("Unauthorized: Only mentors can review activity data");
    };

    let activity = switch (activityData.get(activityId)) {
      case (null) { Runtime.trap("Activity data not found") };
      case (?activity) { activity };
    };

    let updatedActivity : ActivityData = {
      activity with
      mentorReviewed = true;
      sharedWithParent = sharedWithParent;
    };
    activityData.add(activityId, updatedActivity);
  };

  public shared ({ caller }) func updatePermissions(featureName : Text, enabled : Bool, targetUserId : Principal) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can update permissions");
    };

    // Only mentors can update permissions
    if (not isMentor(caller)) {
      Runtime.trap("Unauthorized: Only mentors can update permissions");
    };

    let permissionId = nextPermissionId;
    nextPermissionId += 1;
    let permissionObj : Permission = {
      featureName;
      enabled;
      targetUserId;
      updatedBy = caller;
      updatedAt = Time.now();
      permissionId;
    };
    permissions.add(permissionId, permissionObj);
  };

  public shared ({ caller }) func addInterest(interests : [Text]) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can add interests");
    };

    let userId = caller;
    let user = switch (userProfiles.get(userId)) {
      case (null) { Runtime.trap("User not found") };
      case (?user) { user };
    };
    let updatedUser : UserProfile = {
      user with interests = ?interests;
    };
    userProfiles.add(userId, updatedUser);
  };

  public shared ({ caller }) func deleteUser(userId : Principal) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can delete users");
    };

    // Only mentors can delete users (moderation)
    if (not isMentor(caller)) {
      Runtime.trap("Unauthorized: Only mentors can delete users");
    };

    userProfiles.remove(userId);
  };
};
