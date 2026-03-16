# Renova

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Role selection screen at login (Parent, Kid, Mentor)
- Three separate portal experiences after login
- **Parent Portal**: dashboard with parenting tips/resources, chat with mentors, anonymous community forum, anonymous parent-to-parent chat, session booking with mentors, kids' phone activity monitor (mentor-filtered)
- **Kids Portal**: chat and calls with mentors/community, kids community space, activity/skill sessions (dance, games, singing, movies), age-appropriate content
- **Mentor Portal**: admin-level dashboard, chat with kids and parents, view/filter kids phone activity data, moderate kids activity, manage community sessions and bookings, adjust user permissions
- Soft pink and blue color palette throughout

### Modify
- N/A (new project)

### Remove
- N/A

## Implementation Plan

### Backend
- User management with three roles: parent, kid, mentor
- Messages: direct messages between users (with role-based access)
- Community forum posts (anonymous for parents)
- Activity sessions: types (dance, games, singing, movies), bookings
- Kids activity data: entries submitted, mentor review/filter, parent visibility flag
- Session bookings: mentor availability, parent requests
- Community sessions management by mentors
- User permissions management (mentors can adjust)

### Frontend
- Landing/login page with role selector (Parent, Kid, Mentor cards)
- Login form per role with themed styling
- Parent Portal: dashboard, parenting tips, mentor chat, anonymous forum, session booking, activity monitor
- Kids Portal: community space, activity sessions, mentor/peer chat
- Mentor Portal: admin dashboard, user management, kids data review, session management, permission controls
- Soft pink (#f9a8d4 range) and blue (#93c5fd range) palette, family-friendly typography
