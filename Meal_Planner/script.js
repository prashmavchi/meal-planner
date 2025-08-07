// Healthy Indian meal options for weight management
const mealDatabase = {
    breakfast: {
        vegetarian: [
            {
                name: "Moong Dal Cheela with Hirva Chatni",
                ingredients: ["1 cup moong dal", "1 inch ginger", "2 green chilies", "1/2 tsp turmeric", "Salt to taste", "Fresh coriander", "Mint leaves"],
                instructions: [
                    "Soak moong dal for 2 hours and grind to smooth paste",
                    "Add ginger, chilies, turmeric and salt",
                    "Make thin pancakes on non-stick pan",
                    "Serve with hirva chatni"
                ],
                nutrition: "High in protein, low in calories. Moong dal provides essential amino acids and fiber for sustained energy."
            },
            {
                name: "Rava Sheera with Badam",
                ingredients: ["1 cup rava (semolina)", "1/2 cup ghee", "1/2 cup sugar", "2 cups milk", "1/4 cup chopped almonds", "1/4 cup raisins", "1/2 tsp cardamom powder"],
                instructions: [
                    "Heat ghee in a heavy-bottomed pan",
                    "Add rava and roast on medium heat until golden",
                    "Heat milk separately, add to roasted rava slowly",
                    "Add sugar, badam, raisins and elaichi powder",
                    "Cook until thick, stirring continuously",
                    "Serve warm"
                ],
                nutrition: "Energy-rich breakfast with healthy fats from ghee and nuts. Provides quick energy for active children."
            },
            {
                name: "Kanda Poha with Shinganachi Chatni",
                ingredients: ["1 cup poha", "1 large onion", "2 tbsp peanuts", "1 tsp mustard seeds", "Turmeric", "Lemon juice", "Coriander", "Curry leaves"],
                instructions: [
                    "Wash and drain poha",
                    "Heat oil, add mustard seeds and peanuts",
                    "Add sliced kanda, cook until tender",
                    "Add poha, turmeric, mix gently",
                    "Garnish with dhania and limbu"
                ],
                nutrition: "Light yet filling. Rich in carbohydrates and vitamin C from lemon. Perfect for growing children."
            },
            {
                name: "Upma with Coconut Chutney",
                ingredients: ["1 cup rava (semolina)", "1 onion chopped", "2 green chilies", "1 inch ginger", "Curry leaves", "Mustard seeds", "Urad dal", "Coconut for chutney"],
                instructions: [
                    "Dry roast rava until light golden",
                    "Heat oil, add mustard seeds, urad dal",
                    "Add curry leaves, onion, ginger, chilies",
                    "Add water carefully, then roasted rava",
                    "Cook until water is absorbed",
                    "Serve with coconut chutney"
                ],
                nutrition: "Easy to digest semolina provides energy. Light breakfast perfect for weight management."
            },
            {
                name: "Thalipeeth with Dahi",
                ingredients: ["1/2 cup jowar flour", "1/2 cup bajra flour", "1/4 cup rice flour", "1 onion chopped", "Ginger-garlic paste", "Green chilies", "Coriander"],
                instructions: [
                    "Mix all flours with spices",
                    "Add chopped kanda, ginger-garlic paste",
                    "Make dough with water, rest for 15 minutes",
                    "Make thick pancakes on tawa with ghee",
                    "Serve hot with fresh dahi"
                ],
                nutrition: "Complete nutrition from multiple grains. High in fiber and essential nutrients for growing children."
            },
            {
                name: "Idli-Sambar with Coconut Chutney",
                ingredients: ["1 cup idli rice", "1/2 cup urad dal", "Toor dal", "Mixed vegetables", "Sambar powder", "Tamarind", "Coconut", "Green chilies"],
                instructions: [
                    "Soak rice and urad dal separately for 4-6 hours",
                    "Grind to smooth batter and ferment overnight",
                    "Steam idlis in idli maker",
                    "Prepare sambar with vegetables and spices",
                    "Serve with coconut chutney"
                ],
                nutrition: "Fermented food aids digestion. Complete protein from rice-dal combination. Probiotics boost immunity."
            },
            {
                name: "Masala Dosa with Sambar",
                ingredients: ["Dosa batter (rice-urad dal)", "Potato masala", "Onions", "Green chilies", "Curry leaves", "Mustard seeds", "Sambar", "Chutneys"],
                instructions: [
                    "Prepare fermented dosa batter",
                    "Make potato masala with spices",
                    "Spread dosa on hot tawa",
                    "Add potato filling and fold",
                    "Serve with sambar and chutneys"
                ],
                nutrition: "Fermented batter provides probiotics. Potato gives energy and carbohydrates for active children."
            },
            {
                name: "Appe with Green Chutney",
                ingredients: ["Leftover idli/dosa batter", "Onions", "Green chilies", "Ginger", "Curry leaves", "Mustard seeds", "Coriander", "Coconut for chutney"],
                instructions: [
                    "Heat appe pan with little oil",
                    "Add tempering of mustard seeds, curry leaves",
                    "Pour batter in appe molds",
                    "Add chopped onions and chilies",
                    "Cook until golden and crispy",
                    "Serve with green chutney"
                ],
                nutrition: "Light and easy to digest. Fermented batter provides beneficial bacteria for gut health."
            },
            {
                name: "Vegetable Sandwich with Mint Chutney",
                ingredients: ["4 bread slices", "1 cucumber", "1 tomato", "1 potato (boiled)", "1 onion", "Lettuce leaves", "Mint chutney", "Butter", "Chat masala", "Black pepper"],
                instructions: [
                    "Slice cucumber, tomato, and boiled potato thinly",
                    "Apply butter and mint chutney on bread slices",
                    "Layer vegetables - lettuce, cucumber, tomato, potato, onion",
                    "Sprinkle chat masala and black pepper",
                    "Close sandwich and cut diagonally",
                    "Serve fresh with extra chutney"
                ],
                nutrition: "Fresh vegetables provide vitamins and fiber. Whole grain bread offers complex carbohydrates. Perfect light breakfast for weight management."
            },
            {
                name: "Sabudana Khichdi with Dahi",
                ingredients: ["1 cup sabudana", "2 tbsp peanuts", "1 potato", "Green chilies", "Curry leaves", "Lemon", "Fresh curd"],
                instructions: [
                    "Soak sabudana for 4-5 hours or overnight",
                    "Heat oil, add peanuts and cubed potato",
                    "Add soaked sabudana and spices",
                    "Cook until sabudana becomes translucent",
                    "Serve with fresh dahi and lemon"
                ],
                nutrition: "Light carbohydrates from sabudana provide quick energy. Good for digestion and perfect for morning meals."
            },
            {
                name: "Aloo Paratha with Curd",
                ingredients: ["2 cups wheat flour", "3 boiled potatoes", "1 tsp cumin seeds", "Green chilies", "Ginger", "Coriander", "Fresh curd", "Ghee"],
                instructions: [
                    "Make dough with wheat flour and water",
                    "Prepare spiced potato filling with cumin and herbs",
                    "Roll paratha with potato stuffing inside",
                    "Cook on tawa with ghee until golden",
                    "Serve hot with fresh curd"
                ],
                nutrition: "North Indian favorite providing complex carbs and protein. Potatoes give energy while curd adds probiotics."
            },
            {
                name: "Rava Upma with Coconut Chutney",
                ingredients: ["1 cup semolina", "Mixed vegetables", "Mustard seeds", "Curry leaves", "Coconut", "Green chilies", "Ginger"],
                instructions: [
                    "Dry roast rava until light golden",
                    "Heat oil, add mustard seeds and curry leaves",
                    "Add vegetables and sauté",
                    "Add roasted rava with water carefully",
                    "Serve with fresh coconut chutney"
                ],
                nutrition: "South Indian classic that's easy to digest. Provides sustained energy with added vegetables for vitamins."
            }
        ],
        nonVegetarian: [
            {
                name: "Anda Bhurji with Poli",
                ingredients: ["2 eggs", "1 onion chopped", "1 tomato chopped", "1 green chili", "1/2 tsp turmeric", "1 tsp oil", "Coriander"],
                instructions: [
                    "Heat oil in pan, sauté kanda until golden",
                    "Add tomato and hari mirch",
                    "Beat anda with haldi and namak",
                    "Pour into pan and scramble",
                    "Garnish with dhania, serve with poli"
                ],
                nutrition: "High-quality protein from eggs. Contains all essential amino acids for growing children."
            },
            {
                name: "Kombdi Rassa with Poli",
                ingredients: ["100g chicken pieces", "1 onion", "1 tomato", "Garam masala", "Turmeric", "Red chili powder", "Coriander", "Whole wheat flour"],
                instructions: [
                    "Cook kombdi pieces with basic masale",
                    "Prepare light rassa with kanda-tomato",
                    "Add cooked chicken to rassa",
                    "Make soft polis and serve with rassa"
                ],
                nutrition: "Lean protein from chicken. Traditional Indian preparation with authentic spices for better digestion."
            },
            {
                name: "Koliwada Machli with Solkadhi",
                ingredients: ["100g fish pieces", "Gram flour", "Rice flour", "Red chili powder", "Turmeric", "Coconut milk", "Kokum"],
                instructions: [
                    "Marinate machli with masale",
                    "Coat with flour mixture",
                    "Shallow fry until crispy",
                    "Serve with cooling solkadhi"
                ],
                nutrition: "Rich in omega-3 fatty acids. Solkadhi provides probiotics and aids digestion."
            },
            {
                name: "Egg Curry with Poli",
                ingredients: ["4 eggs", "2 onions", "2 tomatoes", "Ginger-garlic paste", "Turmeric", "Red chili powder", "Garam masala", "Coconut", "Whole wheat flour"],
                instructions: [
                    "Boil eggs and peel them",
                    "Make curry base with onions, tomatoes and spices",
                    "Add boiled eggs to the curry",
                    "Simmer for 5-10 minutes",
                    "Serve with fresh poli or chapati"
                ],
                nutrition: "Complete protein from eggs with essential amino acids. Rich in vitamins B12 and D for growing children."
            },
            {
                name: "Boiled Eggs with Toast",
                ingredients: ["2-3 eggs", "4 bread slices", "Butter", "Salt", "Black pepper", "Chat masala", "Fresh herbs (optional)"],
                instructions: [
                    "Boil eggs for 8-10 minutes until hard-boiled",
                    "Peel and slice the eggs",
                    "Toast bread slices until golden",
                    "Apply butter on toast",
                    "Top with sliced eggs, sprinkle salt, pepper and chat masala",
                    "Garnish with fresh herbs if desired"
                ],
                nutrition: "High-quality protein and healthy fats. Simple preparation provides sustained energy for active children."
            },
            {
                name: "Chicken Sandwich with Cheese",
                ingredients: ["Bread slices", "Cooked chicken pieces", "Cheese slices", "Mayonnaise", "Lettuce", "Tomato", "Cucumber", "Black pepper"],
                instructions: [
                    "Cook chicken pieces with basic spices",
                    "Apply mayonnaise on bread slices",
                    "Layer with lettuce, tomato, cucumber",
                    "Add cooked chicken and cheese slice",
                    "Season with black pepper and close sandwich"
                ],
                nutrition: "Protein-rich breakfast with lean chicken. Cheese provides calcium and vegetables add vitamins."
            }
        ]
    },
    lunch: {
        vegetarian: [
            {
                name: "Bhaat-Dal with Lonche ani Papad",
                ingredients: ["1 cup rice", "1/2 cup toor dal", "Goda masala", "Turmeric", "Hing", "Curry leaves", "Mustard seeds", "Mixed pickle", "Papad"],
                instructions: [
                    "Cook bhaat and dal separately",
                    "Prepare dal tadka with goda masala",
                    "Add curry leaves and hing",
                    "Serve with lonche and roasted papad"
                ],
                nutrition: "Complete meal with carbohydrates and proteins. Fermented pickle aids digestion."
            },
            {
                name: "Bharli Vangi with Rice",
                ingredients: ["4 small brinjals", "1 cup rice", "Coconut-peanut stuffing", "Goda masala", "Jaggery", "Tamarind", "Oil"],
                instructions: [
                    "Slit vangi and stuff with coconut-peanut mixture",
                    "Cook with goda masala and gud",
                    "Prepare steamed rice",
                    "Serve hot bharli vangi with rice"
                ],
                nutrition: "High fiber from brinjal. Coconut provides healthy fats for growing children. Rice provides energy."
            },
            {
                name: "Palak Pithla with Chapati",
                ingredients: ["2 cups palak", "1/2 cup besan", "Green chilies", "Ginger", "Turmeric", "Hing", "Whole wheat flour for chapati"],
                instructions: [
                    "Make smooth paste of besan with water",
                    "Add chopped palak, spices",
                    "Cook until thick, stirring continuously",
                    "Serve with soft wheat chapati"
                ],
                nutrition: "Iron-rich palak with protein from besan. Perfect combination for healthy growth."
            },
            {
                name: "Zunka with Poli",
                ingredients: ["1 cup besan", "2 onions", "Green chilies", "Ginger", "Turmeric", "Whole wheat flour", "Garlic", "Red chilies for thecha"],
                instructions: [
                    "Make zunka with besan and kanda",
                    "Add ginger, chilies, turmeric",
                    "Prepare soft wheat polis",
                    "Make spicy thecha as accompaniment"
                ],
                nutrition: "High protein from besan and complex carbs from wheat. Authentic Indian combination popular across regions."
            },
            {
                name: "Soya Chunk Pulao with Dahi Raita",
                ingredients: ["1 cup basmati rice", "1/2 cup soya chunks", "1 onion", "Whole spices (bay leaf, cinnamon, cardamom)", "Ginger-garlic paste", "Fresh curd", "Cucumber", "Mint leaves", "Roasted cumin powder"],
                instructions: [
                    "Soak soya chunks in hot water for 15 minutes, squeeze and set aside",
                    "Cook basmati rice with whole spices until 70% done",
                    "Sauté onions, add ginger-garlic paste and soya chunks",
                    "Layer rice with soya chunks and cook on dum",
                    "Prepare raita with curd, cucumber, mint and cumin powder"
                ],
                nutrition: "High protein from soya chunks provides complete amino acids. Pulao offers complex carbohydrates and the raita aids digestion with probiotics."
            },
            {
                name: "White Sauce Rigatoni Pasta",
                ingredients: ["2 cups rigatoni pasta", "2 tbsp butter", "2 tbsp flour", "1 cup milk", "1/2 cup cheese", "Mixed vegetables (bell peppers, corn, peas)", "Garlic", "Italian herbs", "Salt", "Black pepper"],
                instructions: [
                    "Boil rigatoni pasta until al dente, drain",
                    "Make white sauce: melt butter, add flour, cook for 1 minute",
                    "Gradually add milk, whisk continuously",
                    "Add cheese, stir until melted",
                    "Sauté mixed vegetables with garlic",
                    "Mix pasta with white sauce and vegetables",
                    "Season with herbs, salt and pepper"
                ],
                nutrition: "Provides carbohydrates for energy and protein from cheese and milk. Vegetables add vitamins and fiber. Kid-friendly meal."
            },
            {
                name: "Rajma Chawal with Pickle",
                ingredients: ["1 cup rajma (kidney beans)", "1 cup basmati rice", "2 onions", "2 tomatoes", "Ginger-garlic paste", "Cumin seeds", "Garam masala", "Mixed pickle"],
                instructions: [
                    "Soak rajma overnight and pressure cook until soft",
                    "Cook basmati rice separately",
                    "Prepare rajma curry with onions, tomatoes and spices",
                    "Simmer until thick and flavorful",
                    "Serve hot rajma with rice and pickle"
                ],
                nutrition: "Classic North Indian combination. Rajma provides protein and fiber while rice gives energy. Complete amino acid profile."
            },
            {
                name: "Chole Bhature with Onions",
                ingredients: ["1 cup chickpeas", "2 cups flour for bhature", "Yogurt", "Onions", "Tomatoes", "Chole masala", "Ginger-garlic paste", "Pickled onions"],
                instructions: [
                    "Soak chickpeas overnight and pressure cook",
                    "Make bhature dough with flour, yogurt and salt",
                    "Prepare spicy chole curry with masalas",
                    "Deep fry bhature until puffed and golden",
                    "Serve hot with pickled onions"
                ],
                nutrition: "Popular Punjabi dish rich in protein from chickpeas. Provides energy and essential nutrients for growing children."
            }
        ],
        nonVegetarian: [
            {
                name: "Kombdi Masala with Chapati",
                ingredients: ["200g chicken", "2 onions", "2 tomatoes", "Garam masala", "Goda masala", "Coconut", "Whole wheat flour"],
                instructions: [
                    "Cook kombdi with authentic Maharashtrian masale",
                    "Add grated coconut for rich gravy",
                    "Prepare soft chapatis",
                    "Serve hot with fresh chapati"
                ],
                nutrition: "High-quality protein from chicken with traditional spices for better digestion."
            },
            {
                name: "Koliwada Machli Curry with Bhaat",
                ingredients: ["200g fish pieces", "Coconut", "Red chilies", "Turmeric", "Kokum", "Curry leaves", "Rice"],
                instructions: [
                    "Marinate machli with haldi",
                    "Prepare coconut-based curry",
                    "Add kokum for tangy flavor",
                    "Serve with steamed bhaat"
                ],
                nutrition: "Omega-3 rich fish with coconut providing healthy fats. Kokum aids digestion."
            },
            {
                name: "Mutton Sukka with Poli",
                ingredients: ["200g mutton pieces", "Dry coconut", "Red chilies", "Goda masala", "Onions", "Whole wheat flour for poli"],
                instructions: [
                    "Cook mutton until tender",
                    "Dry roast with coconut and spices",
                    "Make soft polis",
                    "Serve sukka with fresh poli"
                ],
                nutrition: "Iron-rich mutton prepared in traditional Indian style. High protein content for growing children."
            },
            {
                name: "Koliwada Prawns with Rice",
                ingredients: ["200g prawns", "Rice flour", "Besan", "Red chili powder", "Turmeric", "Ginger-garlic paste", "Rice", "Lemon"],
                instructions: [
                    "Clean prawns and marinate with spices",
                    "Coat with rice flour and besan mixture",
                    "Pan fry until golden and crispy",
                    "Serve with steamed rice and lemon"
                ],
                nutrition: "High protein seafood rich in omega-3 fatty acids. Light and nutritious meal."
            },
            {
                name: "Pomfret Fish Curry with Chapati",
                ingredients: ["200g pomfret pieces", "Coconut milk", "Kokum", "Green chilies", "Ginger", "Curry leaves", "Turmeric", "Whole wheat flour"],
                instructions: [
                    "Marinate pomfret with turmeric and salt",
                    "Prepare coconut-based curry with kokum",
                    "Add fish pieces and simmer gently",
                    "Serve with soft chapatis"
                ],
                nutrition: "Pomfret is rich in omega-3 and easy to digest. Coconut curry provides healthy fats."
            },
            {
                name: "Surmai Masala with Bhaat",
                ingredients: ["200g surmai steaks", "Onions", "Tomatoes", "Goda masala", "Coconut", "Tamarind", "Rice", "Coriander"],
                instructions: [
                    "Marinate surmai with basic spices",
                    "Pan fry fish steaks lightly",
                    "Prepare spicy masala gravy",
                    "Add fried fish to gravy and simmer",
                    "Serve with rice and fresh coriander"
                ],
                nutrition: "Surmai is excellent source of protein and omega-3. Traditional coastal preparation."
            },
            {
                name: "Chicken Biryani with Raita",
                ingredients: ["Basmati rice", "Chicken pieces", "Yogurt", "Biryani masala", "Fried onions", "Mint", "Saffron", "Cucumber raita"],
                instructions: [
                    "Marinate chicken in yogurt and spices",
                    "Cook rice with whole spices until 70% done",
                    "Layer marinated chicken with rice",
                    "Cook on dum with saffron and fried onions",
                    "Serve with cucumber raita"
                ],
                nutrition: "Royal Hyderabadi dish rich in protein. Complete meal with aromatic spices that aid digestion."
            },
            {
                name: "Fish Curry with Rice",
                ingredients: ["200g fish pieces", "Coconut milk", "Curry leaves", "Mustard seeds", "Turmeric", "Red chili powder", "Tamarind", "Rice"],
                instructions: [
                    "Marinate fish with turmeric and salt",
                    "Prepare coconut-based curry with spices",
                    "Add fish pieces and simmer gently",
                    "Finish with curry leaves tempering",
                    "Serve with steamed rice"
                ],
                nutrition: "South Indian style fish curry rich in omega-3 fatty acids. Coconut provides healthy fats for brain development."
            }
        ]
    },
    dinner: {
        vegetarian: [
            {
                name: "Pithla with Bhakri ani Thecha",
                ingredients: ["1/2 cup besan", "Green chilies", "Ginger", "Turmeric", "Hing", "Bajra flour", "Garlic", "Red chilies"],
                instructions: [
                    "Make smooth pithla with besan and spices",
                    "Cook until thick and creamy",
                    "Prepare fresh bajra bhakri",
                    "Make spicy thecha as side"
                ],
                nutrition: "Light dinner with protein from besan. Easy to digest and perfect for evening meals."
            },
            {
                name: "Misal Pav with Onions",
                ingredients: ["1 cup mixed sprouts", "Misal masala", "2 onions", "2 tomatoes", "Farsan", "Pav bread", "Lemon", "Coriander"],
                instructions: [
                    "Cook sprouts with misal masala",
                    "Prepare spicy rassa with onions and tomatoes",
                    "Serve hot misal in bowl",
                    "Top with chopped onions, farsan, and coriander",
                    "Serve with buttered pav and lemon"
                ],
                nutrition: "High protein from sprouts. Traditional Indian street food that's filling and nutritious."
            },
            {
                name: "Koshimbir with Bhel",
                ingredients: ["Cucumber", "Carrot", "Onion", "Coconut", "Puffed rice", "Peanuts", "Tamarind chutney", "Green chutney"],
                instructions: [
                    "Chop vegetables finely for koshimbir",
                    "Add grated coconut and lemon",
                    "Mix bhel with chutneys",
                    "Serve fresh and crunchy"
                ],
                nutrition: "Fresh vegetables provide vitamins and fiber. Light evening snack perfect for weight management."
            },
            {
                name: "Rassa with Poli",
                ingredients: ["2 tomatoes", "1 onion", "Goda masala", "Turmeric", "Coconut", "Whole wheat flour", "Jaggery"],
                instructions: [
                    "Prepare tomato-onion rassa",
                    "Add goda masala and coconut",
                    "Make soft polis with wheat flour",
                    "Serve hot rassa with poli"
                ],
                nutrition: "Light tomato-based curry with complex carbs from wheat. Easy on stomach for dinner."
            },
            {
                name: "Usal with Pav",
                ingredients: ["1 cup mixed sprouts", "2 onions", "2 tomatoes", "Goda masala", "Coconut", "Pav bread"],
                instructions: [
                    "Cook sprouts until tender",
                    "Add kanda-tomato masala",
                    "Garnish with fresh coconut",
                    "Serve with soft pav"
                ],
                nutrition: "High protein from sprouts. Perfect light dinner with essential amino acids."
            },
            {
                name: "Dalimbi Usal with Bhakri",
                ingredients: ["1 cup black-eyed peas", "Coconut", "Onion", "Goda masala", "Kokum", "Bajra flour"],
                instructions: [
                    "Pressure cook dalimbi until soft",
                    "Add coconut-onion masala",
                    "Add kokum for tangy taste",
                    "Serve with fresh bhakri"
                ],
                nutrition: "High fiber and protein from dalimbi. Light yet nutritious dinner option."
            },
            {
                name: "Thalipeeth with Lonche",
                ingredients: ["Mixed millet flours", "Onion", "Green chilies", "Coriander", "Sesame seeds", "Mixed pickle"],
                instructions: [
                    "Mix all flours with spices",
                    "Make thick pancakes with vegetables",
                    "Cook on tawa with minimal oil",
                    "Serve with traditional lonche"
                ],
                nutrition: "Nutritious multigrain pancake with complex carbohydrates and fiber."
            },
            {
                name: "Nachni Bhakri with Pithla",
                ingredients: ["1 cup nachni flour", "1/2 cup besan", "Water as needed", "Salt", "Green chilies", "Ginger", "Turmeric", "Hing"],
                instructions: [
                    "Mix nachni flour with salt and water to make dough",
                    "Roll into thick bhakris and cook on tawa",
                    "Make simple pithla with besan and spices",
                    "Serve hot bhakri with pithla"
                ],
                nutrition: "Excellent source of calcium and iron. Nachni is a superfood that aids in weight loss and bone health."
            },
            {
                name: "Dal Khichdi with Ghee",
                ingredients: ["1/2 cup rice", "1/2 cup moong dal", "Turmeric", "Salt", "Ghee", "Cumin seeds", "Ginger", "Green chilies"],
                instructions: [
                    "Wash rice and dal together",
                    "Pressure cook with turmeric and salt",
                    "Heat ghee, add cumin seeds",
                    "Add ginger and green chilies",
                    "Pour over cooked khichdi and mix"
                ],
                nutrition: "Perfect comfort food that's easy to digest. Complete protein from rice-dal combination. Ideal for dinner."
            },
            {
                name: "Roti Sabzi with Dal",
                ingredients: ["Wheat flour for rotis", "Seasonal vegetables", "Toor dal", "Turmeric", "Cumin seeds", "Mustard seeds", "Curry leaves", "Green chilies"],
                instructions: [
                    "Make soft rotis with wheat flour",
                    "Cook toor dal with turmeric",
                    "Prepare simple sabzi with seasonal vegetables",
                    "Add tempering to dal",
                    "Serve rotis with sabzi and dal"
                ],
                nutrition: "Balanced meal with complex carbs, protein, and vegetables. Traditional Indian combination for complete nutrition."
            },
            {
                name: "Vegetable Pulao with Raita",
                ingredients: ["Basmati rice", "Mixed vegetables", "Whole spices", "Ginger-garlic paste", "Curd", "Cucumber", "Mint", "Roasted cumin powder"],
                instructions: [
                    "Cook basmati rice with whole spices and vegetables",
                    "Layer and cook on dum for 10 minutes",
                    "Prepare cucumber raita with mint",
                    "Add roasted cumin powder to raita",
                    "Serve pulao with cooling raita"
                ],
                nutrition: "One-pot meal with vegetables providing vitamins. Raita aids digestion and provides probiotics."
            }
        ],
        nonVegetarian: [
            {
                name: "Kombdi Che Sukke with Solkadhi",
                ingredients: ["200g chicken pieces", "Dry coconut", "Red chilies", "Goda masala", "Coconut milk", "Kokum"],
                instructions: [
                    "Cook kombdi with dry masale",
                    "Dry roast until sukka texture",
                    "Prepare cooling solkadhi",
                    "Serve sukke with solkadhi"
                ],
                nutrition: "High protein chicken in traditional Indian style. Popular across different regions of India."
            },
            {
                name: "Machli Koliwada with Bhaat",
                ingredients: ["200g fish pieces", "Rice flour", "Besan", "Red chili powder", "Turmeric", "Rice"],
                instructions: [
                    "Marinate machli with spices",
                    "Coat with flour mixture",
                    "Pan fry until golden",
                    "Serve with steamed bhaat"
                ],
                nutrition: "Omega-3 rich fish with minimal oil. Light preparation perfect for dinner."
            },
            {
                name: "Anda Curry with Poli",
                ingredients: ["4 eggs", "2 onions", "2 tomatoes", "Goda masala", "Coconut", "Whole wheat flour"],
                instructions: [
                    "Boil anda and peel",
                    "Prepare kanda-tomato curry",
                    "Add boiled eggs to curry",
                    "Serve with soft poli"
                ],
                nutrition: "Complete protein from eggs. Light curry preparation suitable for evening meals."
            },
            {
                name: "Koliwada Prawns with Solkadhi",
                ingredients: ["200g prawns", "Rice flour", "Red chili powder", "Turmeric", "Coconut milk", "Kokum"],
                instructions: [
                    "Clean and marinate prawns",
                    "Coat with spiced flour",
                    "Pan fry until crispy",
                    "Serve with refreshing solkadhi"
                ],
                nutrition: "High protein seafood with beneficial omega-3 fatty acids. Solkadhi provides probiotics."
            },
            {
                name: "Mutton Rassa with Bhakri",
                ingredients: ["200g mutton pieces", "Onions", "Tomatoes", "Goda masala", "Coconut", "Bajra flour", "Ginger-garlic"],
                instructions: [
                    "Cook mutton with basic spices until tender",
                    "Prepare thin rassa with coconut and tomatoes",
                    "Add cooked mutton to rassa",
                    "Make fresh bajra bhakris",
                    "Serve hot rassa with bhakri"
                ],
                nutrition: "Iron-rich mutton in light gravy. Traditional dinner preparation that's filling yet digestible across Indian cuisine."
            },
            {
                name: "Pomfret Fry with Solkadhi",
                ingredients: ["200g pomfret pieces", "Rice flour", "Red chili powder", "Turmeric", "Salt", "Coconut milk", "Kokum", "Ginger"],
                instructions: [
                    "Marinate pomfret with spices for 30 minutes",
                    "Coat lightly with rice flour",
                    "Pan fry until golden on both sides",
                    "Prepare refreshing solkadhi",
                    "Serve crispy fish with solkadhi"
                ],
                nutrition: "Light fish preparation perfect for dinner. Pomfret is easy to digest and rich in omega-3."
            },
            {
                name: "Surmai Curry with Poli",
                ingredients: ["200g surmai steaks", "Coconut milk", "Kokum", "Green chilies", "Curry leaves", "Whole wheat flour", "Ginger"],
                instructions: [
                    "Cut surmai into medium pieces",
                    "Prepare light coconut curry with kokum",
                    "Add fish pieces and cook gently",
                    "Make soft polis",
                    "Serve curry with fresh poli"
                ],
                nutrition: "Surmai provides excellent protein and omega-3. Light curry preparation suitable for dinner."
            },
            {
                name: "Chicken Keema with Pav",
                ingredients: ["200g chicken keema", "Onions", "Tomatoes", "Ginger-garlic paste", "Garam masala", "Green peas", "Pav bread", "Coriander"],
                instructions: [
                    "Cook chicken keema with onions and spices",
                    "Add tomatoes and green peas",
                    "Simmer until keema is well cooked",
                    "Warm pav bread",
                    "Serve keema with soft pav and coriander"
                ],
                nutrition: "Mumbai street food favorite. High protein keema with complex carbs from pav. Light dinner option."
            },
            {
                name: "Fish Fry with Dal Rice",
                ingredients: ["200g fish fillets", "Rice flour", "Turmeric", "Red chili powder", "Rice", "Toor dal", "Curry leaves", "Lemon"],
                instructions: [
                    "Marinate fish with spices and rice flour",
                    "Shallow fry until golden and crispy",
                    "Cook dal and rice separately",
                    "Add curry leaves tempering to dal",
                    "Serve fish fry with dal rice and lemon"
                ],
                nutrition: "Light fish preparation with minimal oil. Dal rice provides complete protein and easy digestion for dinner."
            }
        ]
    }
};

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
let currentPlan = {};
let includeNonVeg = true;

// DOM elements
const generateBtn = document.getElementById('generateWeeklyPlan');
const refreshBtn = document.getElementById('refreshPlan');
const nonVegToggle = document.getElementById('includeNonVeg');
const weekGrid = document.getElementById('weekGrid');
const recipeDetails = document.getElementById('recipeDetails');
const closeRecipeBtn = document.getElementById('closeRecipe');

// Event listeners
generateBtn.addEventListener('click', generateWeeklyPlan);
refreshBtn.addEventListener('click', generateWeeklyPlan);
nonVegToggle.addEventListener('change', (e) => {
    includeNonVeg = e.target.checked;
});
closeRecipeBtn.addEventListener('click', closeRecipeModal);

// Utility functions
function getRandomItem(array) {
    return array[Math.floor(Math.random() * array.length)];
}

function shuffle(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

function generateMealPlan() {
    const plan = {};
    const usedBreakfasts = [];
    const usedLunches = [];
    const usedDinners = [];

    days.forEach(day => {
        plan[day] = {
            breakfast: null,
            lunch: null,
            dinner: null
        };
    });

    // Ensure no repetition for weekday breakfasts, lunches, and dinners
    const weekdays = days.slice(0, 5); // Monday to Friday

    // WEEKDAYS: Vegetarian for breakfast and lunch, non-veg option for dinner only
    const weekdayBreakfastOptions = mealDatabase.breakfast.vegetarian;
    const weekdayLunchOptions = mealDatabase.lunch.vegetarian;
    const weekdayDinnerOptions = includeNonVeg 
        ? [...mealDatabase.dinner.vegetarian, ...mealDatabase.dinner.nonVegetarian]
        : mealDatabase.dinner.vegetarian;
    
    const shuffledWeekdayBreakfasts = shuffle(weekdayBreakfastOptions);
    const shuffledWeekdayLunches = shuffle(weekdayLunchOptions);
    const shuffledWeekdayDinners = shuffle(weekdayDinnerOptions);
    
    weekdays.forEach((day, index) => {
        plan[day].breakfast = shuffledWeekdayBreakfasts[index % shuffledWeekdayBreakfasts.length];
        plan[day].lunch = shuffledWeekdayLunches[index % shuffledWeekdayLunches.length];
        plan[day].dinner = shuffledWeekdayDinners[index % shuffledWeekdayDinners.length];
    });

    // WEEKENDS: Can include non-vegetarian options for lunch and dinner
    const weekendBreakfastOptions = mealDatabase.breakfast.vegetarian; // Breakfast always vegetarian
    const weekendLunchOptions = includeNonVeg 
        ? [...mealDatabase.lunch.vegetarian, ...mealDatabase.lunch.nonVegetarian]
        : mealDatabase.lunch.vegetarian;
    const weekendDinnerOptions = includeNonVeg 
        ? [...mealDatabase.dinner.vegetarian, ...mealDatabase.dinner.nonVegetarian]
        : mealDatabase.dinner.vegetarian;

    ['Saturday', 'Sunday'].forEach(day => {
        plan[day].breakfast = getRandomItem(weekendBreakfastOptions);
        plan[day].lunch = getRandomItem(weekendLunchOptions);
        plan[day].dinner = getRandomItem(weekendDinnerOptions);
    });

    return plan;
}

function getMealTags(meal, mealType) {
    const tags = [];
    
    // Check if it's vegetarian or non-vegetarian
    const isVeg = mealDatabase.breakfast.vegetarian.includes(meal) || 
                 mealDatabase.lunch.vegetarian.includes(meal) ||
                 mealDatabase.dinner.vegetarian.includes(meal);
    tags.push(isVeg ? 'veg' : 'non-veg');
    
    tags.push('healthy');
    
    return tags;
}

function createDayCard(day, meals) {
    const dayCard = document.createElement('div');
    dayCard.className = 'day-card';
    
    const dayHeader = document.createElement('div');
    dayHeader.className = 'day-header';
    dayHeader.textContent = day;
    
    const mealsContainer = document.createElement('div');
    mealsContainer.className = 'meals';
    
    ['breakfast', 'lunch', 'dinner'].forEach(mealType => {
        const meal = meals[mealType];
        const mealElement = document.createElement('div');
        mealElement.className = `meal ${mealType}`;
        mealElement.addEventListener('click', (e) => showRecipeDetails(meal, e.currentTarget));
        
        const mealTypeElement = document.createElement('div');
        mealTypeElement.className = 'meal-type';
        
        const emoji = mealType === 'breakfast' ? '🌅' : mealType === 'lunch' ? '☀️' : '🌙';
        mealTypeElement.innerHTML = `${emoji} ${mealType.charAt(0).toUpperCase() + mealType.slice(1)}`;
        
        const mealNameElement = document.createElement('div');
        mealNameElement.className = 'meal-name';
        mealNameElement.textContent = meal.name;
        
        const tagsContainer = document.createElement('div');
        tagsContainer.className = 'meal-tags';
        
        const tags = getMealTags(meal, mealType);
        tags.forEach(tag => {
            const tagElement = document.createElement('span');
            tagElement.className = `tag ${tag}`;
            tagElement.textContent = tag.replace('-', ' ');
            tagsContainer.appendChild(tagElement);
        });
        
        mealElement.appendChild(mealTypeElement);
        mealElement.appendChild(mealNameElement);
        mealElement.appendChild(tagsContainer);
        
        mealsContainer.appendChild(mealElement);
    });
    
    dayCard.appendChild(dayHeader);
    dayCard.appendChild(mealsContainer);
    
    return dayCard;
}

function generateWeeklyPlan() {
    weekGrid.innerHTML = '<div class="loading">Generating your healthy meal plan... 🍽️</div>';
    
    setTimeout(() => {
        currentPlan = generateMealPlan();
        displayWeeklyPlan();
    }, 500);
}

function displayWeeklyPlan() {
    weekGrid.innerHTML = '';
    
    days.forEach(day => {
        const dayCard = createDayCard(day, currentPlan[day]);
        weekGrid.appendChild(dayCard);
    });
}

function showRecipeDetails(meal, clickedElement) {
    // Remove any existing popup
    const existingPopup = document.getElementById('recipe-popup');
    if (existingPopup) {
        existingPopup.remove();
    }
    
    // Create popup HTML
    const popupHTML = `
        <div id="recipe-popup" style="
            position: fixed;
            background: white;
            border: 2px solid #0078d4;
            border-radius: 12px;
            width: 380px;
            max-height: 500px;
            overflow-y: auto;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
            z-index: 99999;
            font-family: 'Segoe UI', sans-serif;
        ">
            <div style="background: linear-gradient(135deg, #0078d4 0%, #106ebe 100%); color: white; padding: 16px; border-radius: 10px 10px 0 0; position: relative;">
                <h3 style="margin: 0; font-size: 18px; padding-right: 30px;">${meal.name}</h3>
                <button onclick="document.getElementById('recipe-popup').remove()" style="
                    position: absolute;
                    top: 12px;
                    right: 12px;
                    background: rgba(255,255,255,0.2);
                    border: none;
                    color: white;
                    font-size: 20px;
                    width: 28px;
                    height: 28px;
                    border-radius: 50%;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                ">&times;</button>
            </div>
            <div style="padding: 16px;">
                <div style="margin-bottom: 16px;">
                    <h4 style="color: #0078d4; margin: 0 0 8px 0; font-size: 14px; display: flex; align-items: center; gap: 6px;">
                        🛒 Ingredients
                        </h4>
                        <ul style="margin: 0; padding: 0; list-style: none;">
                            ${meal.ingredients.map(ingredient => 
                                `<li style="padding: 6px 12px; margin-bottom: 4px; background: #f8f9fa; border-radius: 4px; border-left: 3px solid #0078d4; font-size: 13px;">${ingredient}</li>`
                            ).join('')}
                        </ul>
                    </div>
                    <div style="margin-bottom: 16px;">
                        <h4 style="color: #0078d4; margin: 0 0 8px 0; font-size: 14px; display: flex; align-items: center; gap: 6px;">
                            👩‍🍳 Instructions
                        </h4>
                        <ol style="margin: 0; padding: 0; list-style: none;">
                            ${meal.instructions.map((instruction, index) => 
                                `<li style="padding: 6px 12px; margin-bottom: 4px; background: #f8f9fa; border-radius: 4px; border-left: 3px solid #0078d4; font-size: 13px;">${index + 1}. ${instruction}</li>`
                            ).join('')}
                        </ol>
                    </div>
                    <div>
                        <h4 style="color: #0078d4; margin: 0 0 8px 0; font-size: 14px; display: flex; align-items: center; gap: 6px;">
                            💪 Nutritional Benefits
                        </h4>
                        <div style="background: linear-gradient(135deg, #e8f5e8 0%, #f0f9f0 100%); padding: 12px; border-radius: 6px; border: 1px solid #c3e6cb; color: #155724; font-size: 13px; line-height: 1.4;">
                            ${meal.nutrition}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Add popup to page
    document.body.insertAdjacentHTML('beforeend', popupHTML);
    
    // Position the popup
    const popup = document.getElementById('recipe-popup');
    const rect = clickedElement.getBoundingClientRect();
    
    // Calculate position
    let left = rect.right + 15; // 15px gap to the right
    let top = rect.top;
    
    // Check if popup goes off-screen to the right
    if (left + 380 > window.innerWidth) {
        left = rect.left - 380 - 15; // Position to the left
    }
    
    // Check if popup goes off-screen to the left  
    if (left < 10) {
        left = 10; // Minimum left margin
    }
    
    // Check vertical positioning
    if (top + 500 > window.innerHeight) {
        top = window.innerHeight - 500 - 10; // Adjust to fit
    }
    
    if (top < 10) {
        top = 10; // Minimum top margin
    }
    
    // Apply position
    popup.style.left = left + 'px';
    popup.style.top = top + 'px';
    
    // Add animation
    popup.style.opacity = '0';
    popup.style.transform = 'scale(0.8)';
    popup.style.transition = 'all 0.2s ease-out';
    
    setTimeout(() => {
        popup.style.opacity = '1';
        popup.style.transform = 'scale(1)';
    }, 10);
    
    // Close popup when clicking outside
    setTimeout(() => {
        document.addEventListener('click', function closeOnOutsideClick(e) {
            if (!popup.contains(e.target) && !clickedElement.contains(e.target)) {
                popup.remove();
                document.removeEventListener('click', closeOnOutsideClick);
            }
        });
    }, 100);
}

function closeRecipeModal() {
    recipeDetails.classList.remove('show');
    recipeDetails.style.display = 'none';
}

// Close modal when clicking outside
recipeDetails.addEventListener('click', (e) => {
    if (e.target === recipeDetails) {
        closeRecipeModal();
    }
});

// Generate initial plan when page loads
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(generateWeeklyPlan, 1000);
});
