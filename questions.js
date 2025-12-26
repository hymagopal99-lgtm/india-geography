// MCQ Questions Data - India's Borders and Surrounding Oceans
// Organized into 5 Sets of 15 Questions Each
// Each set contains a mix of Easy, Moderate, and Tough questions

const questionsData = [
    // ========== SET 1 (15 Questions) - Mixed Difficulty ==========
    {
        id: 1,
        set: 1,
        section: "borders",
        difficulty: "easy",
        type: "text",
        question: "Which country shares the longest land border with India?",
        options: ["China", "Pakistan", "Bangladesh", "Myanmar"],
        correct: 2,
        explanation: "Bangladesh shares the longest land border with India, stretching approximately 4,096 km across West Bengal, Assam, Meghalaya, Tripura, and Mizoram."
    },
    {
        id: 2,
        set: 1,
        section: "borders",
        difficulty: "easy",
        type: "text",
        question: "How many countries share land borders with India?",
        options: ["5", "6", "7", "8"],
        correct: 2,
        explanation: "India shares land borders with 7 countries: Pakistan, Afghanistan, China, Nepal, Bhutan, Bangladesh, and Myanmar."
    },
    {
        id: 3,
        set: 1,
        section: "oceans",
        difficulty: "easy",
        type: "text",
        question: "Which ocean is located to the south of India?",
        options: ["Atlantic Ocean", "Pacific Ocean", "Indian Ocean", "Arctic Ocean"],
        correct: 2,
        explanation: "The Indian Ocean lies to the south of India and is named after the country."
    },
    {
        id: 4,
        set: 1,
        section: "oceans",
        difficulty: "easy",
        type: "text",
        question: "Which sea is located to the west of India?",
        options: ["Bay of Bengal", "Arabian Sea", "Red Sea", "Mediterranean Sea"],
        correct: 1,
        explanation: "The Arabian Sea forms the western boundary of India, touching states like Gujarat, Maharashtra, Goa, Karnataka, and Kerala."
    },
    {
        id: 5,
        set: 1,
        section: "oceans",
        difficulty: "easy",
        type: "text",
        question: "Which water body is located to the east of India?",
        options: ["Arabian Sea", "Indian Ocean", "Bay of Bengal", "Pacific Ocean"],
        correct: 2,
        explanation: "The Bay of Bengal is located to the east of India, bordering states like West Bengal, Odisha, Andhra Pradesh, and Tamil Nadu."
    },
    {
        id: 6,
        set: 1,
        section: "borders",
        difficulty: "moderate",
        type: "text",
        question: "Which Indian state does NOT share a border with Bangladesh?",
        options: ["Tripura", "Mizoram", "Assam", "Manipur"],
        correct: 3,
        explanation: "Manipur does not share a border with Bangladesh. The states bordering Bangladesh are West Bengal, Assam, Meghalaya, Tripura, and Mizoram."
    },
    {
        id: 7,
        set: 1,
        section: "borders",
        difficulty: "moderate",
        type: "text",
        question: "The Radcliffe Line is the border between India and which country?",
        options: ["China", "Pakistan", "Nepal", "Myanmar"],
        correct: 1,
        explanation: "The Radcliffe Line, drawn in 1947 during the partition of India, serves as the border between India and Pakistan."
    },
    {
        id: 8,
        set: 1,
        section: "borders",
        difficulty: "moderate",
        type: "text",
        question: "Which state of India shares borders with three countries: Nepal, Bhutan, and China?",
        options: ["Uttarakhand", "Himachal Pradesh", "Sikkim", "Arunachal Pradesh"],
        correct: 2,
        explanation: "Sikkim shares its borders with three countries: Nepal to the west, Bhutan to the east, and China (Tibet) to the north."
    },
    {
        id: 9,
        set: 1,
        section: "oceans",
        difficulty: "moderate",
        type: "text",
        question: "Which strait separates India from Sri Lanka?",
        options: ["Malacca Strait", "Palk Strait", "Hormuz Strait", "Bering Strait"],
        correct: 1,
        explanation: "The Palk Strait separates India (Tamil Nadu) from Sri Lanka and is a narrow channel connecting the Bay of Bengal with the Gulf of Mannar."
    },
    {
        id: 10,
        set: 1,
        section: "map",
        difficulty: "moderate",
        type: "map",
        question: "Which direction would you travel from India to reach Myanmar?",
        options: ["North", "South", "East", "West"],
        correct: 2,
        explanation: "Myanmar is located to the east of India, sharing borders with states like Arunachal Pradesh, Nagaland, Manipur, and Mizoram."
    },
    {
        id: 11,
        set: 1,
        section: "borders",
        difficulty: "tough",
        type: "text",
        question: "The Line of Actual Control (LAC) is the effective border between India and which country?",
        options: ["Pakistan", "China", "Nepal", "Bhutan"],
        correct: 1,
        explanation: "The LAC is the effective border between India and China, established after the 1962 Sino-Indian War, though it is not officially recognized as an international boundary."
    },
    {
        id: 12,
        set: 1,
        section: "borders",
        difficulty: "tough",
        type: "text",
        question: "The McMahon Line, disputed by China, forms the boundary between India and China in which region?",
        options: ["Ladakh", "Sikkim", "Arunachal Pradesh", "Uttarakhand"],
        correct: 2,
        explanation: "The McMahon Line, drawn during the 1914 Simla Convention, demarcates the border between India (Arunachal Pradesh) and Tibet (China), though China does not recognize it."
    },
    {
        id: 13,
        set: 1,
        section: "oceans",
        difficulty: "tough",
        type: "text",
        question: "What is the extent of India's Exclusive Economic Zone (EEZ) from the baseline?",
        options: ["12 nautical miles", "24 nautical miles", "200 nautical miles", "350 nautical miles"],
        correct: 2,
        explanation: "India's EEZ extends up to 200 nautical miles from the baseline, as per UNCLOS (United Nations Convention on the Law of the Sea), giving India exclusive rights to marine resources."
    },
    {
        id: 14,
        set: 1,
        section: "oceans",
        difficulty: "tough",
        type: "text",
        question: "The Nine Degree Channel separates which two island groups in the Indian Ocean?",
        options: ["Lakshadweep and Maldives", "Minicoy and Lakshadweep", "Andaman and Nicobar", "Maldives and Sri Lanka"],
        correct: 0,
        explanation: "The Nine Degree Channel is a channel in the Indian Ocean between the Lakshadweep Islands (Minicoy) and the Maldives, named for its location at approximately 9°N latitude."
    },
    {
        id: 15,
        set: 1,
        section: "oceans",
        difficulty: "tough",
        type: "text",
        question: "India's territorial waters extend up to how many nautical miles from the baseline?",
        options: ["3 nautical miles", "12 nautical miles", "24 nautical miles", "200 nautical miles"],
        correct: 1,
        explanation: "India's territorial waters extend up to 12 nautical miles from the baseline, within which India has complete sovereignty, as per the Territorial Waters, Continental Shelf, Exclusive Economic Zone and other Maritime Zones Act, 1976."
    },

    // ========== SET 2 (15 Questions) - Mixed Difficulty ==========
    {
        id: 16,
        set: 2,
        section: "borders",
        difficulty: "easy",
        type: "text",
        question: "Which neighboring country of India is landlocked?",
        options: ["Myanmar", "Pakistan", "Nepal", "Bangladesh"],
        correct: 2,
        explanation: "Nepal is a landlocked country located between India and China, with no direct access to the sea."
    },
    {
        id: 17,
        set: 2,
        section: "borders",
        difficulty: "easy",
        type: "text",
        question: "Which of the following is a maritime neighbor of India?",
        options: ["Nepal", "Bhutan", "Sri Lanka", "Afghanistan"],
        correct: 2,
        explanation: "Sri Lanka is a maritime (sea) neighbor of India, located across the Palk Strait to the southeast."
    },
    {
        id: 18,
        set: 2,
        section: "map",
        difficulty: "easy",
        type: "map",
        question: "If you travel from India towards the north, which country will you reach first?",
        options: ["China", "Nepal", "Bhutan", "Pakistan"],
        correct: 1,
        explanation: "Nepal is located directly to the north of India and shares a long border with several Indian states."
    },
    {
        id: 19,
        set: 2,
        section: "map",
        difficulty: "easy",
        type: "map",
        question: "Which country lies to the northeast of India?",
        options: ["Pakistan", "China", "Bangladesh", "Myanmar"],
        correct: 1,
        explanation: "China lies to the northeast (and north) of India, sharing borders with states like Ladakh, Himachal Pradesh, Uttarakhand, Sikkim, and Arunachal Pradesh."
    },
    {
        id: 20,
        set: 2,
        section: "oceans",
        difficulty: "easy",
        type: "text",
        question: "Which union territory of India is located in the Arabian Sea?",
        options: ["Andaman and Nicobar Islands", "Lakshadweep", "Puducherry", "Chandigarh"],
        correct: 1,
        explanation: "Lakshadweep is a group of islands located in the Arabian Sea, off the coast of Kerala."
    },
    {
        id: 21,
        set: 2,
        section: "map",
        difficulty: "moderate",
        type: "map",
        question: "In which direction is Pakistan located from India?",
        options: ["Northeast", "Northwest", "Southeast", "Southwest"],
        correct: 1,
        explanation: "Pakistan is located to the northwest of India, sharing borders with states like Jammu & Kashmir, Punjab, Rajasthan, and Gujarat."
    },
    {
        id: 22,
        set: 2,
        section: "map",
        difficulty: "moderate",
        type: "map",
        question: "Which water body would you cross when traveling from mainland India to the Andaman Islands?",
        options: ["Arabian Sea", "Bay of Bengal", "Indian Ocean", "Palk Strait"],
        correct: 1,
        explanation: "The Andaman Islands are located in the Bay of Bengal, so you would cross this water body when traveling from mainland India."
    },
    {
        id: 23,
        set: 2,
        section: "borders",
        difficulty: "moderate",
        type: "text",
        question: "How many Indian states share a border with Pakistan?",
        options: ["2", "3", "4", "5"],
        correct: 2,
        explanation: "Four Indian states share a border with Pakistan: Jammu & Kashmir (now UT), Punjab, Rajasthan, and Gujarat."
    },
    {
        id: 24,
        set: 2,
        section: "borders",
        difficulty: "moderate",
        type: "text",
        question: "Which Indian state shares the longest border with Nepal?",
        options: ["Bihar", "Uttar Pradesh", "West Bengal", "Uttarakhand"],
        correct: 1,
        explanation: "Uttar Pradesh shares the longest border with Nepal among all Indian states."
    },
    {
        id: 25,
        set: 2,
        section: "oceans",
        difficulty: "moderate",
        type: "text",
        question: "Which channel separates the Andaman Islands from the Nicobar Islands?",
        options: ["Eight Degree Channel", "Nine Degree Channel", "Ten Degree Channel", "Eleven Degree Channel"],
        correct: 2,
        explanation: "The Ten Degree Channel separates the Andaman Islands from the Nicobar Islands."
    },
    {
        id: 26,
        set: 2,
        section: "borders",
        difficulty: "tough",
        type: "text",
        question: "Which pass connects India with Afghanistan through the Wakhan Corridor?",
        options: ["Khyber Pass", "Karakoram Pass", "Wakhjir Pass", "Bolan Pass"],
        correct: 2,
        explanation: "The Wakhjir Pass connects India's Ladakh region with Afghanistan through the narrow Wakhan Corridor, though there is no direct physical border access due to Pakistan-occupied territory."
    },
    {
        id: 27,
        set: 2,
        section: "borders",
        difficulty: "tough",
        type: "text",
        question: "The Sir Creek dispute is a territorial dispute between India and Pakistan over a 96 km strip in which region?",
        options: ["Punjab", "Rann of Kutch", "Kashmir", "Rajasthan"],
        correct: 1,
        explanation: "The Sir Creek dispute involves a 96 km tidal estuary in the Rann of Kutch marshlands between Gujarat (India) and Sindh (Pakistan), affecting both land and maritime boundaries."
    },
    {
        id: 28,
        set: 2,
        section: "borders",
        difficulty: "tough",
        type: "text",
        question: "The Siachen Glacier, the world's highest battlefield, is disputed between India and which country?",
        options: ["China", "Pakistan", "Afghanistan", "Nepal"],
        correct: 1,
        explanation: "The Siachen Glacier in the eastern Karakoram range has been under Indian military control since 1984 (Operation Meghdoot), though Pakistan claims it as part of its territory."
    },
    {
        id: 29,
        set: 2,
        section: "oceans",
        difficulty: "tough",
        type: "text",
        question: "The Ten Degree Channel separates which two island groups?",
        options: ["Car Nicobar and Little Andaman", "Great Nicobar and Sumatra", "Little Andaman and Car Nicobar", "Andaman and Nicobar"],
        correct: 2,
        explanation: "The Ten Degree Channel separates the Andaman Islands from the Nicobar Islands, located at approximately 10°N latitude, and is an important maritime passage."
    },
    {
        id: 30,
        set: 2,
        section: "borders",
        difficulty: "tough",
        type: "text",
        question: "The Lipulekh Pass, a point of dispute with Nepal, is located in which Indian state?",
        options: ["Sikkim", "Himachal Pradesh", "Uttarakhand", "Arunachal Pradesh"],
        correct: 2,
        explanation: "The Lipulekh Pass is located in Uttarakhand at the tri-junction of India, Nepal, and China (Tibet). It is part of the Kailash Mansarovar pilgrimage route and is disputed by Nepal."
    },

    // ========== SET 3 (15 Questions) - Mixed Difficulty ==========
    {
        id: 31,
        set: 3,
        section: "borders",
        difficulty: "easy",
        type: "text",
        question: "Which country is located to the west of India?",
        options: ["China", "Pakistan", "Myanmar", "Bangladesh"],
        correct: 1,
        explanation: "Pakistan is located to the west (and northwest) of India, sharing a long international border."
    },
    {
        id: 32,
        set: 3,
        section: "borders",
        difficulty: "easy",
        type: "text",
        question: "Which small Himalayan kingdom is located between India and China?",
        options: ["Nepal", "Bhutan", "Myanmar", "Afghanistan"],
        correct: 1,
        explanation: "Bhutan is a small Himalayan kingdom located between India and China (Tibet)."
    },
    {
        id: 33,
        set: 3,
        section: "map",
        difficulty: "easy",
        type: "map",
        question: "Which direction is Myanmar from India?",
        options: ["North", "South", "East", "West"],
        correct: 2,
        explanation: "Myanmar is located to the east of India, sharing borders with northeastern states."
    },
    {
        id: 34,
        set: 3,
        section: "oceans",
        difficulty: "easy",
        type: "text",
        question: "In which water body are the Andaman and Nicobar Islands located?",
        options: ["Arabian Sea", "Bay of Bengal", "Indian Ocean", "Pacific Ocean"],
        correct: 1,
        explanation: "The Andaman and Nicobar Islands are located in the Bay of Bengal."
    },
    {
        id: 35,
        set: 3,
        section: "borders",
        difficulty: "easy",
        type: "text",
        question: "Which country shares a border with India in the east?",
        options: ["Pakistan", "Afghanistan", "Bangladesh", "Nepal"],
        correct: 2,
        explanation: "Bangladesh shares India's eastern border, along with Myanmar."
    },
    {
        id: 36,
        set: 3,
        section: "borders",
        difficulty: "moderate",
        type: "text",
        question: "Which state has the longest coastline in India?",
        options: ["Maharashtra", "Tamil Nadu", "Gujarat", "Andhra Pradesh"],
        correct: 2,
        explanation: "Gujarat has the longest coastline among Indian states, approximately 1,600 km."
    },
    {
        id: 37,
        set: 3,
        section: "borders",
        difficulty: "moderate",
        type: "text",
        question: "How many Indian states share a border with Myanmar?",
        options: ["2", "3", "4", "5"],
        correct: 2,
        explanation: "Four Indian states share a border with Myanmar: Arunachal Pradesh, Nagaland, Manipur, and Mizoram."
    },
    {
        id: 38,
        set: 3,
        section: "oceans",
        difficulty: "moderate",
        type: "text",
        question: "Which is the southernmost point of mainland India?",
        options: ["Kanyakumari", "Indira Point", "Cape Comorin", "Point Calimere"],
        correct: 0,
        explanation: "Kanyakumari (also known as Cape Comorin) is the southernmost point of mainland India."
    },
    {
        id: 39,
        set: 3,
        section: "borders",
        difficulty: "moderate",
        type: "text",
        question: "Which Indian state does NOT share a border with Nepal?",
        options: ["Bihar", "Sikkim", "West Bengal", "Assam"],
        correct: 3,
        explanation: "Assam does not share a border with Nepal. The states bordering Nepal are Uttarakhand, Uttar Pradesh, Bihar, West Bengal, and Sikkim."
    },
    {
        id: 40,
        set: 3,
        section: "borders",
        difficulty: "moderate",
        type: "text",
        question: "Which pass connects India with China in Sikkim?",
        options: ["Nathu La", "Rohtang Pass", "Zoji La", "Khyber Pass"],
        correct: 0,
        explanation: "Nathu La is a mountain pass in Sikkim that connects India with China (Tibet)."
    },
    {
        id: 41,
        set: 3,
        section: "borders",
        difficulty: "tough",
        type: "text",
        question: "Which Indian state has the longest international border with Myanmar?",
        options: ["Nagaland", "Manipur", "Arunachal Pradesh", "Mizoram"],
        correct: 2,
        explanation: "Arunachal Pradesh shares the longest border with Myanmar (approximately 520 km), followed by Nagaland, Manipur, and Mizoram."
    },
    {
        id: 42,
        set: 3,
        section: "oceans",
        difficulty: "tough",
        type: "text",
        question: "Which strait separates Great Nicobar Island (India) from Sumatra (Indonesia)?",
        options: ["Malacca Strait", "Sunda Strait", "Great Channel", "Preparis Channel"],
        correct: 2,
        explanation: "The Great Channel (also called Great Nicobar Channel) separates India's southernmost territory, Great Nicobar Island, from Sumatra, Indonesia."
    },
    {
        id: 43,
        set: 3,
        section: "borders",
        difficulty: "tough",
        type: "text",
        question: "The Kalapani territorial dispute involves India, Nepal, and which third country?",
        options: ["Bhutan", "China", "Pakistan", "Bangladesh"],
        correct: 1,
        explanation: "The Kalapani territory is disputed between India and Nepal, with China also claiming parts of it. The area is strategically important as it lies at the tri-junction of India, Nepal, and China."
    },
    {
        id: 44,
        set: 3,
        section: "borders",
        difficulty: "tough",
        type: "map",
        question: "Which Indian state does NOT share a border with China?",
        options: ["Himachal Pradesh", "Uttarakhand", "Sikkim", "Nagaland"],
        correct: 3,
        explanation: "Nagaland does not share a border with China. The five Indian states/UTs bordering China are: Ladakh, Himachal Pradesh, Uttarakhand, Sikkim, and Arunachal Pradesh."
    },
    {
        id: 45,
        set: 3,
        section: "oceans",
        difficulty: "tough",
        type: "text",
        question: "Which international maritime boundary line separates India and Sri Lanka in the Palk Strait region?",
        options: ["Radcliffe Line", "McMahon Line", "International Maritime Boundary Line (IMBL)", "Durand Line"],
        correct: 2,
        explanation: "The International Maritime Boundary Line (IMBL) was established through agreements in 1974 and 1976 between India and Sri Lanka, demarcating the maritime boundary in the Palk Strait and Gulf of Mannar."
    },

    // ========== SET 4 (15 Questions) - Mixed Difficulty ==========
    {
        id: 46,
        set: 4,
        section: "map",
        difficulty: "easy",
        type: "map",
        question: "Which ocean is named after India?",
        options: ["Atlantic Ocean", "Pacific Ocean", "Indian Ocean", "Arctic Ocean"],
        correct: 2,
        explanation: "The Indian Ocean is the only ocean named after a country - India."
    },
    {
        id: 47,
        set: 4,
        section: "borders",
        difficulty: "easy",
        type: "text",
        question: "Which neighboring country of India is also known as Burma?",
        options: ["Nepal", "Bhutan", "Myanmar", "Bangladesh"],
        correct: 2,
        explanation: "Myanmar was formerly known as Burma and shares India's eastern border."
    },
    {
        id: 48,
        set: 4,
        section: "oceans",
        difficulty: "easy",
        type: "text",
        question: "Which island nation is located southwest of India?",
        options: ["Sri Lanka", "Maldives", "Indonesia", "Madagascar"],
        correct: 1,
        explanation: "The Maldives is an island nation located to the southwest of India in the Indian Ocean."
    },
    {
        id: 49,
        set: 4,
        section: "map",
        difficulty: "easy",
        type: "map",
        question: "If you sail westward from Mumbai, which sea will you be traveling through?",
        options: ["Bay of Bengal", "Arabian Sea", "Red Sea", "Mediterranean Sea"],
        correct: 1,
        explanation: "Mumbai is located on the western coast of India, bordering the Arabian Sea."
    },
    {
        id: 50,
        set: 4,
        section: "borders",
        difficulty: "easy",
        type: "text",
        question: "Which country shares the shortest border with India?",
        options: ["Afghanistan", "Bhutan", "Myanmar", "Nepal"],
        correct: 0,
        explanation: "Afghanistan shares the shortest border with India (approximately 106 km) in the Ladakh region."
    },
    {
        id: 51,
        set: 4,
        section: "map",
        difficulty: "moderate",
        type: "map",
        question: "Which Indian city is known as the 'Gateway to the Arabian Sea'?",
        options: ["Mumbai", "Kochi", "Goa", "Mangalore"],
        correct: 0,
        explanation: "Mumbai is known as the 'Gateway to India' and is a major port on the Arabian Sea."
    },
    {
        id: 52,
        set: 4,
        section: "borders",
        difficulty: "moderate",
        type: "text",
        question: "Which river forms part of the India-Bangladesh border?",
        options: ["Ganga", "Brahmaputra", "Teesta", "Meghna"],
        correct: 2,
        explanation: "The Teesta River forms part of the border between India and Bangladesh."
    },
    {
        id: 53,
        set: 4,
        section: "oceans",
        difficulty: "moderate",
        type: "text",
        question: "Which is the largest island in the Lakshadweep group?",
        options: ["Minicoy", "Andrott", "Kavaratti", "Agatti"],
        correct: 1,
        explanation: "Andrott is the largest island in the Lakshadweep archipelago."
    },
    {
        id: 54,
        set: 4,
        section: "borders",
        difficulty: "moderate",
        type: "text",
        question: "Which Indian state has the smallest coastline?",
        options: ["Goa", "Daman and Diu", "Puducherry", "Kerala"],
        correct: 0,
        explanation: "Goa has the smallest coastline among Indian states, approximately 101 km."
    },
    {
        id: 55,
        set: 4,
        section: "map",
        difficulty: "moderate",
        type: "map",
        question: "Which latitude passes through the middle of India?",
        options: ["Equator", "Tropic of Cancer", "Tropic of Capricorn", "Arctic Circle"],
        correct: 1,
        explanation: "The Tropic of Cancer (23.5°N) passes through the middle of India, dividing it into almost two equal parts."
    },
    {
        id: 56,
        set: 4,
        section: "borders",
        difficulty: "tough",
        type: "text",
        question: "What is the approximate length of the Line of Control (LoC) between India and Pakistan?",
        options: ["450 km", "550 km", "740 km", "850 km"],
        correct: 2,
        explanation: "The Line of Control (LoC) between India and Pakistan is approximately 740 km long, serving as the de facto border in the Kashmir region."
    },
    {
        id: 57,
        set: 4,
        section: "oceans",
        difficulty: "tough",
        type: "text",
        question: "Which is the southernmost point of the Republic of India?",
        options: ["Kanyakumari", "Indira Point", "Great Nicobar", "Port Blair"],
        correct: 1,
        explanation: "Indira Point (formerly Pygmalion Point) in the Nicobar Islands is the southernmost point of India, located at 6°45'N latitude."
    },
    {
        id: 58,
        set: 4,
        section: "borders",
        difficulty: "tough",
        type: "text",
        question: "The Durand Line is the international border between which two countries?",
        options: ["India and Pakistan", "Pakistan and Afghanistan", "India and China", "India and Myanmar"],
        correct: 1,
        explanation: "The Durand Line is the 2,670 km international border between Pakistan and Afghanistan, drawn in 1893."
    },
    {
        id: 59,
        set: 4,
        section: "oceans",
        difficulty: "tough",
        type: "text",
        question: "What is India's Contiguous Zone extent from the baseline?",
        options: ["12 nautical miles", "24 nautical miles", "200 nautical miles", "350 nautical miles"],
        correct: 1,
        explanation: "India's Contiguous Zone extends up to 24 nautical miles from the baseline, where India can exercise control necessary to prevent and punish infringement of customs, fiscal, immigration, or sanitary laws."
    },
    {
        id: 60,
        set: 4,
        section: "borders",
        difficulty: "tough",
        type: "text",
        question: "Which river forms the tri-junction of India, Nepal, and China?",
        options: ["Kali River", "Teesta River", "Brahmaputra River", "Sutlej River"],
        correct: 0,
        explanation: "The Kali River (also known as Mahakali River) forms the tri-junction of India, Nepal, and China in the Kalapani region."
    },

    // ========== SET 5 (15 Questions) - Mixed Difficulty ==========
    {
        id: 61,
        set: 5,
        section: "oceans",
        difficulty: "easy",
        type: "text",
        question: "Which coast of India is longer?",
        options: ["East Coast", "West Coast", "Both are equal", "Cannot be determined"],
        correct: 0,
        explanation: "India's east coast (Bay of Bengal) is longer than the west coast (Arabian Sea)."
    },
    {
        id: 62,
        set: 5,
        section: "borders",
        difficulty: "easy",
        type: "text",
        question: "How many maritime neighbors does India have?",
        options: ["1", "2", "3", "4"],
        correct: 1,
        explanation: "India has 2 maritime neighbors: Sri Lanka and Maldives."
    },
    {
        id: 63,
        set: 5,
        section: "map",
        difficulty: "easy",
        type: "map",
        question: "Which water body separates India from Maldives?",
        options: ["Arabian Sea", "Bay of Bengal", "Indian Ocean", "Palk Strait"],
        correct: 2,
        explanation: "The Indian Ocean separates India from the Maldives."
    },
    {
        id: 64,
        set: 5,
        section: "borders",
        difficulty: "easy",
        type: "text",
        question: "Which neighboring country is known as the 'Land of the Thunder Dragon'?",
        options: ["Nepal", "Bhutan", "Myanmar", "Bangladesh"],
        correct: 1,
        explanation: "Bhutan is known as the 'Land of the Thunder Dragon' (Druk Yul in Dzongkha)."
    },
    {
        id: 65,
        set: 5,
        section: "oceans",
        difficulty: "easy",
        type: "text",
        question: "What is the name of the strait between India and Sri Lanka?",
        options: ["Malacca Strait", "Palk Strait", "Hormuz Strait", "Bering Strait"],
        correct: 1,
        explanation: "The Palk Strait separates India (Tamil Nadu) from Sri Lanka."
    },
    {
        id: 66,
        set: 5,
        section: "borders",
        difficulty: "moderate",
        type: "text",
        question: "Which is the only state in India that shares a border with both Bangladesh and Myanmar?",
        options: ["Assam", "Mizoram", "Tripura", "Meghalaya"],
        correct: 1,
        explanation: "Mizoram is the only Indian state that shares borders with both Bangladesh and Myanmar."
    },
    {
        id: 67,
        set: 5,
        section: "oceans",
        difficulty: "moderate",
        type: "text",
        question: "Which group of islands is located closer to the equator?",
        options: ["Andaman and Nicobar", "Lakshadweep", "Both are equal", "Neither"],
        correct: 0,
        explanation: "The Andaman and Nicobar Islands are located closer to the equator than Lakshadweep."
    },
    {
        id: 68,
        set: 5,
        section: "borders",
        difficulty: "moderate",
        type: "text",
        question: "Which Indian state shares the longest border with China?",
        options: ["Ladakh", "Arunachal Pradesh", "Sikkim", "Himachal Pradesh"],
        correct: 1,
        explanation: "Arunachal Pradesh shares the longest border with China among all Indian states."
    },
    {
        id: 69,
        set: 5,
        section: "oceans",
        difficulty: "moderate",
        type: "text",
        question: "What is the total length of India's coastline including islands?",
        options: ["5,423 km", "6,100 km", "7,516 km", "8,200 km"],
        correct: 2,
        explanation: "India's total coastline including islands is approximately 7,516 km."
    },
    {
        id: 70,
        set: 5,
        section: "oceans",
        difficulty: "moderate",
        type: "text",
        question: "Which sea is also known as the 'Erythraean Sea'?",
        options: ["Arabian Sea", "Red Sea", "Bay of Bengal", "Mediterranean Sea"],
        correct: 1,
        explanation: "The Red Sea was historically known as the Erythraean Sea."
    },
    {
        id: 71,
        set: 5,
        section: "oceans",
        difficulty: "tough",
        type: "text",
        question: "Which channel separates Lakshadweep from the Maldives?",
        options: ["Eight Degree Channel", "Nine Degree Channel", "Ten Degree Channel", "Eleven Degree Channel"],
        correct: 1,
        explanation: "The Nine Degree Channel separates India's Lakshadweep Islands from the Maldives, located at approximately 9°N latitude."
    },
    {
        id: 72,
        set: 5,
        section: "borders",
        difficulty: "tough",
        type: "text",
        question: "In which year was Operation Meghdoot launched to secure the Siachen Glacier?",
        options: ["1982", "1984", "1986", "1988"],
        correct: 1,
        explanation: "Operation Meghdoot was launched on April 13, 1984, by the Indian Armed Forces to secure the Siachen Glacier."
    },
    {
        id: 73,
        set: 5,
        section: "oceans",
        difficulty: "tough",
        type: "text",
        question: "Which is the northernmost point of India?",
        options: ["Siachen Glacier", "Indira Col", "Karakoram Pass", "Nathula Pass"],
        correct: 1,
        explanation: "Indira Col in the Siachen Glacier area of Ladakh is the northernmost point of India, located at approximately 35°30'N latitude."
    },
    {
        id: 74,
        set: 5,
        section: "borders",
        difficulty: "tough",
        type: "text",
        question: "Which agreement established the current India-Bangladesh border?",
        options: ["Simla Agreement", "Land Boundary Agreement", "Tashkent Agreement", "Lahore Declaration"],
        correct: 1,
        explanation: "The Land Boundary Agreement of 2015 between India and Bangladesh resolved long-standing border disputes and established the current border through exchange of enclaves."
    },
    {
        id: 75,
        set: 5,
        section: "oceans",
        difficulty: "tough",
        type: "text",
        question: "What is the total area of India's Exclusive Economic Zone (EEZ)?",
        options: ["1.5 million sq km", "2.0 million sq km", "2.5 million sq km", "3.0 million sq km"],
        correct: 1,
        explanation: "India's Exclusive Economic Zone (EEZ) covers an area of approximately 2.02 million square kilometers, giving India rights over marine resources in this vast area."
    }
];

// Export for use in script.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = questionsData;
}
