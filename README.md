# 🍽️ Cafeteria Management System (CMS)

A complete web application for managing college cafeteria operations, built with React.js, featuring role-based access control for staff and students.

## ✨ Features

### 🔐 Authentication & User Management
- **Login/Signup System**: Secure authentication for students and staff
- **Role-Based Access**: Different dashboards and permissions based on user role
- **User Profiles**: Personal information management

### 📋 Menu Management (Staff Only)
- **CRUD Operations**: Add, edit, delete, and manage menu items
- **Item Categories**: Organize food by type (Main Course, Salads, Sides, Beverages, Desserts)
- **Availability Control**: Toggle item availability in real-time
- **Rich Item Details**: Name, description, price, preparation time, vegetarian options

### 🛒 Online Ordering System (Students)
- **Browse Menu**: View available items with search and filtering
- **Shopping Cart**: Add items, adjust quantities, and place orders
- **Special Instructions**: Add custom requests for each order
- **Order Tracking**: Real-time status updates (Pending → Preparing → Ready → Completed)

### 💰 Billing & Payments
- **Auto-Generated Bills**: Complete order details with totals
- **Payment Tracking**: Mark orders as paid/unpaid
- **Payment Methods**: Support for cash and card payments

### 📊 Dashboard & Analytics
- **Staff Dashboard**: 
  - Order statistics and pending orders
  - Popular items analysis
  - Revenue tracking
  - Quick actions for menu and order management
- **Student Dashboard**: 
  - Personal order history
  - Current order tracking
  - Spending analytics
  - Popular items recommendations

### 🔍 Search & Filters
- **Smart Search**: Find items by name or description
- **Category Filtering**: Filter by food type
- **Dietary Options**: Vegetarian-only filter
- **Order Search**: Find orders by customer, items, or ID

### 📱 Responsive Design
- **Mobile-First**: Optimized for all device sizes
- **Modern UI**: Clean, intuitive interface with smooth animations
- **Accessibility**: Keyboard navigation and screen reader support

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd cafeteria-management-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Build for Production
```bash
npm run build
```

## 👥 Demo Accounts

### Admin Account
- **Username**: `admin`
- **Password**: `admin123`
- **Access**: Full system administration, staff management, menu management, order processing, analytics

### Staff Account
- **Username**: `shuvam`
- **Password**: `shuvam123`
- **Access**: Full menu management, order processing, analytics

### Student Account
- **Username**: `nishan`
- **Password**: `nishan123`
- **Access**: Menu browsing, ordering, order tracking

## 🏗️ Project Structure

```
src/
├── components/          # React components
│   ├── admin/          # Admin-specific components
│   ├── auth/           # Authentication components
│   ├── staff/          # Staff-specific components
│   ├── student/        # Student-specific components
│   ├── menu/           # Menu management components
│   ├── orders/         # Order management components
│   └── Navbar.js       # Navigation component
├── contexts/            # React Context providers
│   ├── AuthContext.js  # Authentication state
│   ├── MenuContext.js  # Menu data management
│   └── OrderContext.js # Order data management
├── App.js              # Main application component
├── index.js            # Application entry point
└── index.css           # Global styles
```

## 🔧 Technology Stack

- **Frontend**: React.js 18.2.0
- **Routing**: React Router DOM 6.8.0
- **State Management**: React Context API + Hooks
- **Styling**: Pure CSS with modern features
- **Build Tool**: Create React App
- **Icons**: Emoji-based icons for simplicity

## 📱 Component Architecture

### Core Components
- **Navbar**: Responsive navigation with role-based menu items
- **Auth Components**: Login/Signup forms with validation
- **Dashboard Components**: Role-specific dashboards with statistics (Admin, Staff, Student)
- **Menu Components**: Menu display, management, and ordering
- **Order Components**: Order tracking and management
- **Admin Components**: Staff management and system administration

### Context Providers
- **AuthContext**: Manages user authentication and role-based access
- **MenuContext**: Handles menu data, CRUD operations, and filtering
- **OrderContext**: Manages orders, status updates, and analytics

## 🎨 Design Features

### Visual Design
- **Modern Gradient**: Beautiful color schemes throughout the interface
- **Card-Based Layout**: Clean, organized information presentation
- **Smooth Animations**: Hover effects and transitions for better UX
- **Responsive Grid**: Adaptive layouts for different screen sizes

### User Experience
- **Intuitive Navigation**: Clear menu structure and breadcrumbs
- **Real-Time Updates**: Instant feedback for user actions
- **Error Handling**: User-friendly error messages and validation
- **Loading States**: Visual feedback during data operations

## 🔒 Security Features

- **Protected Routes**: Role-based access control
- **Input Validation**: Form validation and sanitization
- **Session Management**: Secure user session handling
- **Role Verification**: Server-side role checking

## 📊 Data Management

### Sample Data
The application includes pre-populated sample data:
- **Menu Items**: 6 sample food items across different categories
- **Orders**: Sample order history for demonstration
- **Users**: Demo admin, staff and student accounts

### Data Persistence
- **Local Storage**: User sessions and preferences
- **Context State**: In-memory data management
- **Real-Time Updates**: Immediate UI updates for all operations

## 🚀 Deployment

### Build Process
1. Run `npm run build` to create production build
2. Deploy the `build/` folder to your web server
3. Configure server for React Router (SPA routing)

### Environment Variables
- No external API keys required
- All data is managed locally for demonstration
- Easy to integrate with backend APIs

## 🧪 Testing

### Manual Testing
- Test all user roles and permissions
- Verify responsive design on different devices
- Check order flow from creation to completion
- Validate form inputs and error handling

### Browser Compatibility
- **Modern Browsers**: Chrome, Firefox, Safari, Edge
- **Mobile Browsers**: iOS Safari, Chrome Mobile
- **Responsive Design**: Tablet and mobile optimized

## 🔮 Future Enhancements

### Potential Features
- **Real Backend Integration**: Database and API implementation
- **Payment Gateway**: Online payment processing
- **Push Notifications**: Real-time order updates
- **Inventory Management**: Stock tracking and alerts
- **Advanced Analytics**: Detailed reporting and insights
- **Multi-Language Support**: Internationalization
- **Dark Mode**: Theme switching capability

### Technical Improvements
- **State Management**: Redux or Zustand for complex state
- **TypeScript**: Type safety and better development experience
- **Testing Framework**: Jest and React Testing Library
- **Performance Optimization**: Code splitting and lazy loading
- **PWA Features**: Offline support and app-like experience

## 🤝 Contributing

### Development Guidelines
1. Follow React best practices and hooks usage
2. Maintain consistent code formatting and naming conventions
3. Add proper error handling and loading states
4. Ensure responsive design for all components
5. Write clear component documentation

### Code Style
- **Components**: Functional components with hooks
- **Styling**: CSS modules or styled-components
- **State**: Context API for global state, local state for components
- **Props**: Destructure props and use meaningful names

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **React Team**: For the amazing framework
- **CSS Community**: For modern styling techniques
- **Open Source**: For inspiration and best practices

---

**Built with ❤️ for modern cafeteria management**

For questions or support, please open an issue in the repository.
