
const hikes = [
    {
        name: "Bechler Falls",
        stub: "bechler_falls",
        imgSrc: "https://wdd131.netlify.app/examples/hikes/images/bechler-falls.jpg",
        imgAlt: "Image of Bechler Falls",
        distance: "3 miles",
        tags: ["Caves", "Yellowstone", "Waterfall"],
        difficulty: 1,
        description:
            "Beautiful short hike in Yellowstone along the Bechler river to Bechler Falls",
        directions:
            "Take Highway 20 north to Ashton. Turn right into the town and continue through. Follow that road for a few miles then turn left again onto the Cave Falls road.Drive to the end of the Cave Falls road. There is a parking area at the trailhead.",
        trailhead: [44.14457, -110.99781]
    },
    {
        name: "Teton Canyon",
        stub: "teton_canyon",
        imgSrc: "https://wdd131.netlify.app/examples/hikes/images/teton-canyon.jpg",
        imgAlt: "Image of Teton Canyon",
        distance: "3 miles",
        tags: ["Canyon", "Tetons"],
        difficulty: 1,
        description: "Beautiful short (or long) hike through Teton Canyon.",
        directions:
            "Take Highway 33 East to Driggs. Turn left onto Teton Canyon Road. Follow that road for a few miles then turn right onto Staline Raod for a short distance, then left onto Alta Road. Veer right after Alta back onto Teton Canyon Road. There is a parking area at the trailhead.",
        trailhead: [43.75567, -110.91521]
    },
    {
        name: "Denanda Falls",
        stub: "denanda_falls",
        imgSrc: "https://wdd131.netlify.app/examples/hikes/images/denanda-falls.jpg",
        imgAlt: "Image of Denanda Falls",
        distance: "7 miles",
        tags: ["Caves", "Yellowstone", "Waterfall"],
        difficulty: 3,
        description: "Beautiful hike through Bechler meadows to Denanda Falls",
        directions:
            "Take Highway 20 north to Ashton. Turn right into the town and continue through. Follow that road for a few miles then turn left again onto the Cave Falls road. Drive to until you see the sign for Bechler Meadows on the left. Turn there. There is a parking area at the trailhead.",
        trailhead: [44.14974, -111.04564]
    },
    {
        name: "Coffee Pot Rapids",
        stub: "coffee_pot",
        imgSrc: "https://wdd131.netlify.app/examples/hikes/images/coffee-pot.jpg",
        imgAlt: "Image of Bechler Falls",
        distance: "2.2 miles",
        tags: ["Rafting"],
        difficulty: 1,
        description:
            "Beautiful hike along the Henry's Fork of the Snake River to a set of rapids.",
        directions:
            "Take Highway 20 north to Island Park. Continue almost to Mack's in. From Highway 20, turn west on Flatrock Road for 1 mile then turn off on Coffee Pot Road and travel one-half mile to the campground entrance road. There is a parking lot right outside the campground.",
        trailhead: [44.49035, -111.36619]
    },
    {
        name: "Menan Butte",
        stub: "menan_butte",
        imgSrc: "https://wdd131.netlify.app/examples/hikes/images/menan-butte.jpg",
        imgAlt: "Image of Menan Butte",
        distance: "3.4 miles",
        tags: ["Volcanic", "View"],
        difficulty: 2,
        description:
            "A steep climb to one of the largest volcanic tuff cones in the world. 3.4 miles is the full loop around the crater, can be shortened.",
        directions:
            "Take Highway 33 West out of Rexburg for about 8 miles. Turn left onto E Butte Road, the right onto Twin Butte road after about a mile. Follow that road for about 3 miles. You will see the parking lot/trailhead on the left.",
        trailhead: [43.78555, -111.98996]
    }
];

// Select the HTML elements.
const hikeContainer = document.querySelector("#hike-container");
const searchInput = document.querySelector("#search");
const searchButton = document.querySelector("#search-button");

// Generate the tag buttons.
function tagTemplate(tags) {
    return tags
        .map(tag => `<button type="button">${tag}</button>`)
        .join(" ");
}

// Display difficulty using boots and empty placeholders.
function difficultyTemplate(difficulty) {
    let icons = "";

    for (let i = 1; i <= 5; i++) {
        if (i <= difficulty) {
            icons += '<span aria-hidden="true">🥾</span>';
        } else {
            icons += '<span aria-hidden="true">▫️</span>';
        }
    }

    return `
        <span
            class="rating"
            role="img"
            aria-label="Difficulty: ${difficulty} out of 5"
        >
            Difficulty: ${icons}
        </span>
    `;
}

// Build the HTML for one hike.
function hikesTemplate(hike) {
    return `
        <div class="hike-card">
            <div class="hike-content">
                <h2>${hike.name}</h2>

                <div class="hike-tags">
                    ${tagTemplate(hike.tags)}
                </div>

                <p>${hike.description}</p>

                <p>${difficultyTemplate(hike.difficulty)}</p>
            </div>
        </div>
    `;
}

// Display the selected hikes.
function renderHikes(hikeList) {
    hikeContainer.innerHTML = "";

    if (hikeList.length === 0) {
        hikeContainer.innerHTML = "<p>No hikes found.</p>";
        return;
    }

    hikeList.forEach(hike => {
        hikeContainer.innerHTML += hikesTemplate(hike);
    });
}

// Filter hikes by name, description, or tags.
function searchHikes() {
    const query = searchInput.value.trim().toLowerCase();

    const filteredHikes = hikes.filter(hike => {
        return (
            hike.name.toLowerCase().includes(query) ||
            hike.description.toLowerCase().includes(query) ||
            hike.tags.some(tag =>
                tag.toLowerCase().includes(query)
            )
        );
    });

    // Sort by distance, shortest first.
    filteredHikes.sort((a, b) => {
        return parseFloat(a.distance) - parseFloat(b.distance);
    });

    renderHikes(filteredHikes);
}

// Search when the button is clicked.
searchButton.addEventListener("click", searchHikes);

// Search when Enter is pressed.
searchInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        event.preventDefault();
        searchHikes();
    }
});

// Display one random hike when the page first loads.
function init() {
    const randomIndex = Math.floor(Math.random() * hikes.length);
    renderHikes([hikes[randomIndex]]);
}

init();
