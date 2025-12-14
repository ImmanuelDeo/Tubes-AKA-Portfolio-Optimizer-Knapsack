# Investment Portfolio Optimizer

A web application that demonstrates the Knapsack algorithm implementation using both recursive and iterative approaches for investment portfolio optimization. This project compares the performance and time complexity of both algorithms.

## Features

- **Portfolio Optimization**: Uses the Knapsack algorithm to optimize investment portfolios based on asset prices and expected returns
- **Algorithm Comparison**: Implements and compares two approaches:
  - Recursive (Brute-force) - O(2^n) time complexity
  - Iterative (Dynamic Programming) - O(n×W) time complexity
- **Performance Analysis**: Visualizes execution time differences between algorithms
- **Interactive UI**: Modern, responsive interface for managing assets and running optimizations
- **Parallax Design**: Stunning visual design with parallax effects and professional layout

## Technologies Used

### Frontend
- React.js
- Vite
- Chart.js for data visualization
- Framer Motion for animations
- CSS3 for styling

### Backend
- Node.js
- Express.js

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Tubes-2526
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd frontend
   npm install
   ```

## Running the Application

1. **Start the backend server**
   ```bash
   cd backend
   node server.js
   ```
   The backend will run on http://localhost:5000

2. **Start the frontend development server**
   ```bash
   cd frontend
   npm run dev
   ```
   The frontend will run on http://localhost:5178 (or next available port)

## Project Structure

```
Tubes-2526/
├── README.md                           # Project documentation
├── IMPROVEMENTS_SUMMARY.md            # Latest improvements documentation
├── FINAL_ENHANCEMENT_SUMMARY.md       # Previous enhancement documentation
├── Logo_Optimal_Textsamping.png       # Website logo
├── Stock-1.jpg                        # Hero section background image
├── Stock-2.jpg                        # Dashboard section image
├── Stock-3.jpg                        # Add asset section image
├── Stock-4.jpg                        # Optimizer section image
├── backend/
│   ├── data/
│   │   └── assets.json                # Sample investment assets data
│   ├── routes/
│   │   ├── assets.js                  # CRUD operations for assets
│   │   └── optimize.js                # Knapsack algorithm implementation
│   └── server.js                      # Express server setup
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── AnalysisChart.jsx      # Performance visualization
    │   │   ├── AssetForm.jsx          # Form for adding new assets
    │   │   ├── AssetList.jsx          # Display of available assets
    │   │   ├── Navbar.jsx             # Navigation navbar
    │   │   ├── Optimizer.jsx          # Portfolio optimization interface
    │   │   ├── ParallaxHero.jsx       # Parallax hero section
    │   │   └── Particles.jsx          # Background particle effects
    │   ├── styles/
    │   │   └── Main.css               # Main styling
    │   ├── utils/
    │   │   └── imageOptimizer.js      # Image optimization utilities
    │   ├── App.jsx                    # Main application component
    │   └── main.jsx                   # React entry point
    └── index.html                     # HTML template
```

## Algorithm Implementation

### Knapsack Problem

The Knapsack problem is a classic optimization problem where:
- **Weights**: Asset prices
- **Values**: Expected returns
- **Capacity**: Available investment capital

### Recursive Approach (Brute-force)
- **Time Complexity**: O(2^n)
- **Space Complexity**: O(n)
- **Approach**: Evaluates all possible combinations recursively
- **Use Case**: Educational purposes to demonstrate exponential time complexity

### Iterative Approach (Dynamic Programming)
- **Time Complexity**: O(n×W) where n is number of assets and W is capacity
- **Space Complexity**: O(n×W)
- **Approach**: Uses memoization to store intermediate results
- **Use Case**: Practical implementation for real-world scenarios

## Performance Analysis

The application provides visual comparison of both algorithms:
- Execution time vs input size graphs
- Logarithmic scale for better visualization of time differences
- Detailed complexity analysis for each approach

## Visual Design Features

### Parallax Effects
- Stunning hero section with Stock-1.jpg background
- Smooth scrolling navigation with dynamic background movement
- Overlay text with semi-transparent background and blur effect
- Interactive elements with hover animations

### Image Sections
- Dedicated images for each main section:
  - Stock-2.jpg for Dashboard
  - Stock-3.jpg for Add Asset
  - Stock-4.jpg for Optimizer
- Responsive image handling with 3D hover effects
- Dynamic sizing and optimization for different screen sizes

### Modern UI/UX
- Professional color scheme with Proxima Nova font
- Responsive design for all device sizes
- Smooth animations and transitions
- Interactive particle background effects
- Well-spaced navbar with appropriately sized logo

## Usage

1. **View Hero Section**: Experience the parallax effect with the hero message "Sudah yakin dengan aset anda? cari tahu di sini"
2. **Add Assets**: Use the "Tambah Aset Baru" form to add investment assets with their prices and expected returns
3. **View Assets**: See all available assets in the dashboard with Stock-2.jpg background
4. **Optimize Portfolio**: Enter your available capital and run the optimizer with Stock-4.jpg visualization
5. **Analyze Performance**: View the performance comparison chart and complexity analysis

## Academic Project

This project was developed as part of the "Analisis Kompleksitas Algoritma" (Algorithm Complexity Analysis) course to demonstrate:
- Implementation of algorithms with different complexity classes
- Performance comparison between algorithmic approaches
- Practical application of complexity analysis concepts

## Contributing

This is an academic project. Contributions are welcome for educational purposes.

## License

This project is for educational purposes only.