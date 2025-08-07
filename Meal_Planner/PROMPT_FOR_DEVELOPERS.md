# Meal Planner Application - Developer Prompt

## Project Overview
Create a comprehensive weekly meal planner web application designed for families, specifically targeting healthy eating and weight management for children. The application should feature authentic regional cuisine with both vegetarian and non-vegetarian options.

## Core Requirements

### 1. User Interface Design
- **Style**: Modern, professional design inspired by MSN/Microsoft design language
- **Color Scheme**: Microsoft Blue (#0078d4) as primary color with gradients
- **Layout**: Card-based responsive design with clean typography
- **Font**: Segoe UI font family for consistency
- **Animation**: Smooth transitions and hover effects for enhanced user experience

### 2. Meal Database Structure
Create a comprehensive meal database with the following structure:
```javascript
const mealDatabase = {
    breakfast: {
        vegetarian: [/* array of meal objects */],
        nonVegetarian: [/* array of meal objects */]
    },
    lunch: {
        vegetarian: [/* array of meal objects */],
        nonVegetarian: [/* array of meal objects */]
    },
    dinner: {
        vegetarian: [/* array of meal objects */],
        nonVegetarian: [/* array of meal objects */]
    }
};
```

Each meal object should contain:
- `name`: Authentic regional dish name
- `ingredients`: Array of ingredients with quantities
- `instructions`: Step-by-step cooking instructions
- `nutrition`: Health benefits and nutritional information

### 3. Meal Planning Logic
Implement intelligent meal planning with these rules:
- **Weekdays (Monday-Friday)**:
  - Breakfast: Always vegetarian
  - Lunch: Always vegetarian  
  - Dinner: Allow non-vegetarian options if enabled
- **Weekends (Saturday-Sunday)**:
  - Breakfast: Always vegetarian
  - Lunch: Allow non-vegetarian options if enabled
  - Dinner: Allow non-vegetarian options if enabled
- **No Repetition**: Ensure no meal repeats within the same week
- **Randomization**: Shuffle meals to provide variety across weeks

### 4. Interactive Features
- **Toggle Control**: Allow users to include/exclude non-vegetarian meals
- **Generate Plan**: Create a complete 7-day meal plan
- **Refresh Plan**: Generate new plan with different meal combinations
- **Recipe Details**: Click any meal to view detailed recipe information

### 5. Recipe Popup System
Implement a sophisticated popup system with:
- **Positioning**: Appear next to the clicked meal card (not at bottom of page)
- **Responsive**: Adjust position based on viewport boundaries
- **Content**: Display ingredients, instructions, and nutritional benefits
- **Styling**: Professional design with Microsoft color scheme
- **Interaction**: Close on outside click or close button
- **Animation**: Smooth fade-in/scale effect

### 6. Technical Implementation

#### HTML Structure
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Family Meal Planner</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <header class="header">
        <!-- Professional header with branding -->
    </header>
    
    <main class="main-content">
        <section class="controls">
            <!-- Meal planning controls -->
        </section>
        
        <section class="nutrition-tips">
            <!-- Health and nutrition information -->
        </section>
        
        <section class="meal-plan">
            <div id="weekGrid" class="week-grid">
                <!-- Dynamic meal cards will be generated here -->
            </div>
        </section>
    </main>
    
    <script src="script.js"></script>
</body>
</html>
```

#### CSS Requirements
- **Grid Layout**: Use CSS Grid for responsive 7-day layout
- **Card Design**: Elevated cards with hover effects and shadows
- **Color Scheme**: Microsoft Blue gradients and professional styling
- **Typography**: Clear hierarchy with appropriate font sizes
- **Responsive**: Mobile-first design with breakpoints
- **Animations**: Smooth transitions for interactive elements

#### JavaScript Functionality
- **Meal Generation**: Implement shuffle algorithms for variety
- **DOM Manipulation**: Dynamic card creation and population
- **Event Handling**: Click events for meal selection and popup display
- **Popup Positioning**: Advanced positioning logic with viewport detection
- **State Management**: Track current meal plan and user preferences

### 7. Regional Cuisine Integration
Choose a specific regional cuisine and include:
- **Authentic Names**: Use traditional dish names in local language
- **Traditional Ingredients**: Include region-specific ingredients
- **Cultural Context**: Provide background on nutritional traditions
- **Variety**: Minimum 35-40 total meal options across all categories
- **Health Focus**: Emphasize weight management and child nutrition

### 8. Advanced Features to Implement
- **Nutritional Tags**: Display meal categories (veg/non-veg, healthy)
- **Loading States**: Show loading animations during plan generation
- **Error Handling**: Graceful handling of edge cases
- **Accessibility**: ARIA labels and keyboard navigation support
- **Performance**: Optimized rendering for large meal databases

### 9. Popup Positioning Algorithm
Implement sophisticated positioning with:
```javascript
function positionPopup(popup, clickedElement) {
    const rect = clickedElement.getBoundingClientRect();
    let left = rect.right + 15; // Try right side first
    let top = rect.top;
    
    // Boundary detection and adjustment logic
    if (left + popupWidth > window.innerWidth) {
        left = rect.left - popupWidth - 15; // Move to left
    }
    
    // Vertical boundary checks and adjustments
    // Apply calculated position with animation
}
```

### 10. Sample Meal Object
```javascript
{
    name: "Regional Dish Name",
    ingredients: [
        "1 cup main ingredient",
        "2 tbsp spices",
        "Fresh herbs as needed"
    ],
    instructions: [
        "Step 1: Preparation details",
        "Step 2: Cooking process",
        "Step 3: Final presentation"
    ],
    nutrition: "Health benefits and nutritional value explanation focusing on child development and weight management."
}
```

## Success Criteria
- Clean, professional interface with smooth interactions
- Comprehensive meal database with authentic regional options
- Intelligent meal planning algorithm preventing repetition
- Responsive design working across all device sizes
- Perfectly positioned recipe popups with detailed information
- Seamless user experience with intuitive controls

## Optional Enhancements
- Print functionality for weekly meal plans
- Shopping list generation from selected meals
- Meal history and favorites system
- Social sharing capabilities
- Nutritional analysis and calorie tracking
- Meal preparation time estimates

This prompt provides a complete blueprint for creating a sophisticated, family-friendly meal planning application with professional design and advanced functionality.
