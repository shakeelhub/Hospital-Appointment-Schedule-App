🏥 Hospital Appointment Scheduler - Project Submission
Candidate Name: MD Shakeel S
Date: 15/10/2025
Time Spent: 4.5 hours

✅ Completed Features
Core Requirements

✅ Day View Calendar - 8 AM to 6 PM with 30-minute time slots
✅ Week View Calendar - Monday to Sunday grid layout
✅ Doctor Selection - Dropdown with doctor details and working hours
✅ Appointment Display - Correct positioning with patient information
✅ Color-Coded Appointments - By type (Checkup, Consultation, Follow-up, Procedure)
✅ Service Layer Architecture - Clean data separation
✅ Custom Hooks - Headless pattern for business logic
✅ Component Composition - Reusable and maintainable structure

Enhanced Features (Bonus)

✅ Responsive Design - Works seamlessly on mobile and desktop
✅ Professional UI/UX - Healthcare-appropriate design with smooth interactions
✅ Loading States - Visual feedback during data fetching
✅ Error Handling - Graceful error states with helpful messages
✅ Empty States - Friendly messages when no appointments scheduled


🏗️ Architecture & Implementation
Component Structure
ScheduleView (Main Container)
├── DoctorSelector (Doctor selection with detailed profile)
├── ViewNavigation (Day/Week view toggle)
├── DayView (Daily schedule display)
│   ├── TimeGrid (8AM-6PM time slots)
│   └── AppointmentCard (Patient appointment details)
└── WeekView (Weekly overview)
    ├── WeekHeader (Monday-Sunday dates)
    ├── TimeGrid (Consistent time slots)
    └── CompactAppointmentCard (Space-efficient version)

Design Rationale (why did i structure this way) ?
This structure emerged from thinking about how hospital staff actually use scheduling systems. Each component has a single responsibility, making the codebase easy to understand and maintain. The AppointmentCard component is reused across both views with different presentation styles, demonstrating practical component composition.

State Management Approach
I chose custom hooks with the headless pattern as the primary architecture because it perfectly fits this type of data-driven application.
Why this works well:

Business logic lives separately from UI components
Multiple views can share the same data logic
Easy to test and refactor
Components stay focused on presentation

The useDayAppointments and useWeekAppointments hooks handle all the data fetching, filtering, and state management, while the visual components simply receive data and render it.

Service Layer Design
I implemented a comprehensive AppointmentService class that acts as the single source of truth for all data operations:
typescript// Key service methods that power the application:
- getAppointmentsByDoctorAndDate() - Day view data
- getAppointmentsByDoctorAndDateRange() - Week view data  
- getPopulatedAppointment() - Enhanced appointment data
- getAllDoctors() - Doctor list for selection
- appointmentsOverlap() - Conflict detection
- isWithinWorkingHours() - Schedule validation
This service layer abstracts away the mock data implementation, making it easy to switch to a real API later.


Custom Hooks Implementation
The headless pattern shines through these custom hooks:

useDayAppointments(doctorId, date) - Manages the complete day view state
useWeekAppointments(doctorId, weekStartDate) - Handles week view data and navigation
useDoctors() - Controls doctor selection and profile display

These hooks demonstrate the core principle of headless architecture: business logic and state management completely separated from presentation concerns.

🎨 UI/UX Decisions
Calendar Implementation
Time Slot System:
I generated time slots from 8 AM to 6 PM (20 slots of 30 minutes each) using a custom algorithm that ensures consistent spacing and proper time formatting.
Appointment Positioning:
Using CSS Grid provided the most reliable layout for the time-based schedule. Each appointment calculates its duration and spans the appropriate number of time slots, creating a natural visual representation of the schedule.


Color Coding Strategy:
Following healthcare conventions, I assigned specific colors to appointment types:

🔵 Blue for Checkups
🟢 Green for Consultations
🟠 Orange for Follow-ups
🟣 Purple for Procedures
This visual system helps staff quickly identify appointment types at a glance.

Responsive Design Approach
The calendar needed to work across devices, so I implemented:

Horizontal scrolling for the week view on mobile devices
Flexible grid layouts that adapt to screen size
Touch-friendly interactive elements
Readable typography that scales appropriately

The day view stacks naturally on mobile, while the week view provides horizontal scrolling to maintain the calendar metaphor.

🧪 Quality Assurance
Code Quality

✅ TypeScript Strict Mode - No any types, full type safety
✅ ESLint Compliance - Zero linting errors or warnings
✅ Build Validation - Clean production build
✅ Manual Testing - All features verified across different scenarios

Testing Approach
Given the time constraints, I focused on comprehensive manual testing:

Verified appointment positioning across different time slots
Tested doctor switching and data updating
Validated responsive behavior on multiple screen sizes
Confirmed error states and loading indicators work properly


🤔 Implementation Assumptions
During development, I made these practical assumptions:

User Role - Built for front desk staff who need full schedule access
Data Validity - Assumed appointments respect doctor working hours
Time Context - Used local timezone without conversion requirements
Performance Scope - Designed for typical hospital scheduling volumes
Interaction Model - Focused on viewing rather than editing schedules


⚠️ Current Limitations
Being honest about where the implementation could improve:

Appointment Overlaps - Uses basic stacking rather than smart conflict resolution
Accessibility - Missing some ARIA labels and keyboard navigation enhancements
Large Data Sets - No virtualization for extremely high appointment volumes
Week View Density - Shows only one appointment per time slot currently
Print Functionality - No export or print-optimized views


🚀 Future Enhancement Opportunities
With more time, I would prioritize:

Advanced Overlap Handling - Intelligent positioning for conflicting appointments
Appointment Management - Add, edit, and reschedule functionality
Search & Filtering - Find appointments by patient name or type
Multi-Doctor Views - Compare schedules side by side
Real-time Updates - Live schedule synchronization
Export Capabilities - PDF and calendar export options
Accessibility Audit - Full WCAG compliance review


💭 Development Experience
Biggest Challenge
The most complex part was designing the week view to handle the two-dimensional nature of weekly scheduling (days × times) while maintaining clean code architecture. Balancing the grid layout with responsive requirements took careful planning.
Key Learnings
This project reinforced how effective the headless component pattern is for complex applications. Separating data logic from presentation made both aspects easier to reason about and modify.
Most Satisfying Aspect
I'm particularly pleased with how the service layer and custom hooks came together to create a maintainable architecture while still delivering a polished, professional user interface that feels appropriate for healthcare use.

🎯 Development Choices
Time Allocation (4.5 hours total)

45 minutes - Architecture planning and service layer foundation
75 minutes - Day view implementation and testing
75 minutes - Week view development and responsive design
45 minutes - Doctor selector and component integration
30 minutes - Polish, animations, and final testing

Technical Decisions
I chose to build a custom scheduling system rather than using a heavy calendar library because it gave me better control over the specific hospital scheduling requirements and kept the bundle size minimal.
The CSS Grid approach for time slots proved more reliable than absolute positioning, especially for responsive behavior. TypeScript was invaluable for catching potential issues early and making the code self-documenting.

📚 Technology Stack & AI Usage
Libraries Used

date-fns - For reliable date manipulation and formatting
Lucide React - Clean, consistent icons throughout the interface
Tailwind CSS - Efficient styling with design consistency
framer-motion - For in-animations when component is rednering or mounting on DOM 

AI Tool Usage
Claude AI (Anthropic) was used in the following specific ways:
Architecture Validation:

Discussed headless component patterns and custom hook structures
Reviewed service layer design approaches for data separation
Brainstormed component composition strategies

Technical Guidance:

Asked about TypeScript best practices for generic types and interfaces
Discussed CSS Grid vs Flexbox for calendar layouts
Explored responsive design patterns for complex data tables

Problem Solving:

When stuck on week view grid layout, discussed alternative approaches
Reviewed date manipulation logic for time slot generation
Discussed performance considerations for appointment rendering

Important Note on AI Usage:
I used AI primarily as a thinking partner and technical reviewer rather than a code generator. All the actual implementation code, architecture decisions, and business logic were written by me. The AI conversations helped me validate my approach and consider alternatives, but the final code reflects my own understanding and design choices.
Development Approach
The React and TypeScript documentation were my primary references, along with studying real healthcare scheduling systems to understand practical workflow needs. I focused on understanding the "why" behind each technical decision rather than just copying solutions.

📝 Final Thoughts
This project demonstrates a solid foundation for a hospital scheduling system that balances technical architecture with practical usability. The codebase is structured to support future enhancements while providing immediate value for viewing and managing appointments.
The attention to healthcare-appropriate design—clear information hierarchy, appropriate color coding, and responsive behavior—shows understanding of the actual user context beyond just technical requirements.
I enjoyed the challenge of building something that needs to work reliably in a professional healthcare environment while maintaining clean, maintainable code architecture.

Thank you for reviewing! Open to feedback and questions.