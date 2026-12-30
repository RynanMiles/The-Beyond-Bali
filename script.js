document.addEventListener("DOMContentLoaded", () => {
    const catalogTabs = Array.from(document.querySelectorAll(".catalog-tab"));
    const selectCatalogCategory = (category) => {
        const selectedTab = catalogTabs.find((tab) => tab.id === `tab-${category}`);
        if (!selectedTab) {
            return;
        }

        catalogTabs.forEach((tab) => {
            const isSelected = tab === selectedTab;
            tab.setAttribute("aria-selected", String(isSelected));
            tab.tabIndex = isSelected ? 0 : -1;
            document.getElementById(tab.getAttribute("aria-controls")).hidden = !isSelected;
        });
    };

    const requestedCategory = new URLSearchParams(window.location.search).get("category");
    if (requestedCategory) {
        selectCatalogCategory(requestedCategory);
    }

    catalogTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            selectCatalogCategory(tab.id.replace("tab-", ""));
        });
        tab.addEventListener("keydown", (event) => {
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") {
                return;
            }

            event.preventDefault();
            const direction = event.key === "ArrowRight" ? 1 : -1;
            const currentIndex = catalogTabs.indexOf(tab);
            const nextTab = catalogTabs[(currentIndex + direction + catalogTabs.length) % catalogTabs.length];
            selectCatalogCategory(nextTab.id.replace("tab-", ""));
            nextTab.focus();
        });
    });

    document.querySelectorAll(".cardcontainer").forEach((track) => {
        track.addEventListener("wheel", (event) => {
            const maxScrollLeft = track.scrollWidth - track.clientWidth;
            if (maxScrollLeft <= 0) {
                return;
            }

            const scrollDelta = event.deltaX || event.deltaY;
            const atStart = track.scrollLeft <= 0;
            const atEnd = track.scrollLeft >= maxScrollLeft - 1;
            if ((scrollDelta < 0 && atStart) || (scrollDelta > 0 && atEnd)) {
                return;
            }

            event.preventDefault();
            track.scrollLeft += scrollDelta;
        }, { passive: false });
    });

    const detailsPage = document.querySelector(".details-gallery");
    if (detailsPage) {
        // Add an entry and catalog link; add { src, alt } items to images for a carousel.
        const detailItems = {
            "nusa-penida": {
                category: "Tour",
                title: "Nusa Penida Island Tour",
                price: "Starting at IDR 450,000.00",
                description: "HIGHLIGHTS:<br>- Embark on a Nusa Penida day trip from Bali and enjoy a full day of adventure and breathtaking views <br>- Make a stop at Kelingking Beach and have your photo taken with the famed T-Rex-shaped cliffs as your backdrop<br>- Get the chance to swim in the crystal clear emerald waters of the island's natural infinity pool, Angel Billabong<br>- Experience the diverse marine life of Bali (depending on the weather) during snorkeling activities at Crystal Bay, Manta Bay, or Gamat Bay<br><br>WEST TRIP PACKAGE ITINERARY:<br>- Kelingking Beach<br>- Angel Billabong<br>- Broken Beach<br>- Crystal Bay<br><br>Optional activity:<br>- Snorkeling at Manta Bay, Gamat Bay, Crystal Bay or Mangrove Point (additional chargecharge USD 25/pax) <br><br>DURATION<br>Approximately 8 Hours (depending on traffic and weather conditions) <br><br>TOUR PRICES:<br>- Solo traveler USD 55<br>- Group 2pax USD 42/pax<br>- Group 3pax USD 37/pax<br>- Group 4pax USD 34/pax<br>- Group 5pax USD 31/pax<br>- Group 6pax USD 28/pax<br><br>INCLUDED<br>- Return ticket shared boat rides Nusa Penida tour from Sanur Harbor (worth USD 20) <br>- Transport in a private car at Nusa Penida day trip <br>- Entrance fees<br>- Lunch and bottled water <br>- Basic English-speaking driver<br>- Local tax (IDR 25.000) <br><br>EXCLUDED<br>- Hotel pick-up and drop-off service from Denpasar, Seminyak, Kuta, Legian, Jimbaran and Nusa Dua (additional USD 20 for the private shuttle) <br>- Optional shared snorkeling activity  (Crystal Bay, Manta Bay or Gamat Bay) and equipment rental about USD 25/pax<br>- Other personal expenses<br>- Tips & gratuities (optional) <br><br>WEST & EAST TRIP PACKAGE ITINERARY:<br>- Kelingking Beach<br>- Angel Billabong<br>- Broken Beach<br>- Diamond Beach<br>- Treehouse<br><br>Optional activity:<br>- Snorkeling at Manta Bay, Gamat Bay, Crystal Bay or Mangrove Point (additional charge USD 25/pax) <br><br>DURATION<br>Approximately 8 Hours (depending on traffic and weather conditions)<br><br>TOUR PRICES:<br>- Solo traveler USD 61<br>- Group 2pax USD 46/pax<br>- Group 3pax USD 43/pax<br>- Group 4pax USD 40/pax<br>- Group 5pax USD 37/pax<br>- Group 6pax USD 34/pax<br><br>INCLUDED:<br>- Return ticket shared boat rides Nusa Penida tour from Sanur Harbor (worth USD 20) <br>- Transport in a private car at Nusa Penida day trip <br>- Entrance fees<br>- Lunch and bottled water <br>- Basic English-speaking driver<br>- Local tax (IDR 25.000) <br><br>EXCLUDED:<br>- Hotel pick-up and drop-off service from Denpasar, Seminyak, Kuta, Legian, Jimbaran and Nusa Dua (additional USD 20 for the private shuttle) <br>- Optional shared snorkeling activity  (Crystal Bay, Manta Bay or Gamat Bay) and equipment rental about USD 25/pax<br>- Other personal expenses<br>- Tips & gratuities (optional) <br><br>NOTES:<br>- Please note that the infrastructures on Nusa Penida are underdeveloped, you may experience a bumpy ride on some routes within the island.<br>- These tours use a shared fast boat, please expect the possibility of delay time in boarding and taking off.",
                images: [
                    {src: "images/NusaPenida.jpg"},
                    {src: "images/NusaPenida2.jpg"},
                    {src: "images/NusaPenida3.jpg"}
                ]
            },
            "kintamani": {
                category: "Tour",
                title: "Kintamani Volcano Tour",
                price: "Starting at IDR 700,000.00",
                description: "HIGHLIGHTS:<br>- Take a seat at the traditional Balinese Barong & Keris dance performance<br>- Enjoy the architecture of buildings and land processing Penglipuran Village <br>- Enjoy views of Batur Volcano over sparklingly clear waters<br>- Visit Tirta Empul holy spring water temple and observe Balinese purify their body's water element in a spiritual bathing ceremony at the holy spring fountains <br>- Enjoy air-conditioned transport with hotel pick up, accompanied by your friendly private driver<br><br>ITINERARY:<br>- Barong dance<br>- Penglipuran village<br>- Kintamani volcano view<br>- Tirta Empul holy spring water<br><br>DURATION<br>Approximately 8 Hours (depending on traffic and weather conditions) <br><br>TOUR PRICE :<br>USD 40/Car (1pax up to 6pax) <br><br>INCLUDED:<br>- English Speaking Driver<br>- Fuel<br>- Parking/Toll fees<br>- Mineral water<br><br>EXCLUDED:<br>- Entrance fees<br>- Other personal expenses<br>- Tips & gratuities (optional) <br><br>NOTES:<br>You may customize your itinerary and get the chance to do other activities and sightseeing in a day. The activities you can combine with Kintamani Volcano tour are:<br>- Batur sunrise tracking/Jeep sunrise adventure<br>- White water rafting or tube rafting<br>- ATV ride<br>- Cycling<br>- Bali jungle swing<br>- Breakfast with Orangutan<br>- Cooking class<br>- Spa<br>- etc.",
                images: [
                    {src: "images/Kintamani.jpg"},
                    {src: "images/Kintamani2.webp"},
                    {src: "images/Kintamani3.webp"}
                ]
            },
            "ubud": {
                category: "Tours",
                title: "Ubud Tour",
                price: "Starting at IDR 700,000.00",
                description: "HIGHLIGHTS:<br>- Take a seat at a traditional Balinese Barong & Keris performance <br>- See Bali's local craft industries in action, everything from art to jewelry to woodwork<br>- Get to meet hundreds of playful long-tailed monkeys when you explore Ubud Monkey Forest<br>- Journey to the heart of Ubud and discover the lust Tegallalang Rice Terraces<br>- Beat the heat and take a dip into the coolcool waters of the 50 feet drop Tegenungan Waterfall<br>- Enjoy air-conditioned transport with hotel pick up, accompanied by your friendly private driver <br><br>ITINERARY:<br>- Barong dance<br>- Batubulan batik & silver smith handmade/Mas art village<br>- Monkey Forest<br>- Ubud Center/Ubud Palace<br>- Tegallalang rice terraces<br>- Tegenungan waterfall<br><br>DURATION:<br>Approximately 8 Hours (depending on traffic and weather conditions) <br><br>TOUR PRICE:<br>USD 40/Car (1pax up to 6pax) <br><br>INCLUDED:<br>- English Speaking Driver<br>- Fuel<br>- Parking/Toll fees<br>- Mineral water<br><br>EXCLUDED:<br>- Entrance fees<br>- Other personal expenses<br>- Tips and gratuities (optional) <br><br>NOTES:<br>You may customize your itinerary and get the chance to do extra activities and sightseeing in a day. The activities you can combine with the Ubud tour are:<br>- White water rafting or tube rafting<br>- ATV ride<br>- Cycling<br>- Bali jungle swing<br>- Breakfast with Orangutan<br>- Elephant mud bathing <br>- Cooking class<br>- Spa<br>- Etc.",
                images: [
                    {src: "images/Ubud.jpg"},
                    {src: "images/Ubud2.jpg"},
                    {src: "images/Ubud3.jpg"}
                ]
            },
            "bedugul-tanah-lot": {
                category: "Tours",
                title: "Bedugul and Tanah Lot Sunset Tour",
                price: "Starting at IDR 850,000.00",
                description: "HIGHLIGHTS:<br>- See the iconic Ulun Danu Beratan, one of the most visited and most photographed tourist destinations in  Bali<br>- Gaze upon the natural panorama of the Jatiluwih Rice Terraces, recognized as a UNESCO Cultural Heritage Site <br>- Cross waters and step onto the legendary Tanah Lot Temple to see its world-famous sunset view<br>- Explore the best of Bali in convenient round-trip transfers accompanied by an English-speaking driver <br><br>ITINERARY:<br>- Ulundanu Temple<br>- Jatiluwih Rice Terraces<br>- Tanah Lot Temple <br><br>DURATION:<br>Approximately 8 hours (defending traffic and weather conditions) <br><br>TOUR PRICE:<br>USD 40/Car (1pax up to 6pax) <br><br>INCLUDED:<br>- English Speaking Driver<br>- Fuel<br>- Parking /Toll fees<br>- Mineral waterwater<br><br>EXCLUDED:<br>- Entrance fees<br>- Others personal expenses<br>- Tips and gratuities (optional) <br><br>NOTES:<br>You may customize your itinerary and get the chance to do extra activities and sightseeing in a day. The activities you can combine with Bedugul and Tanah Lot Sunset Tour are:<br>- White water rafting or tube rafting<br>- ATV ride<br>- Cycling<br>- Bali jungle swing<br>- Breakfast with Orangutan<br>- Cooking class<br>- Spa<br>- Etc.<br>",
                images: [
                    {src: "images/TanahLot.jpg"},
                    {src: "images/Bedugul.jpg"},
                    {src: "images/Bedugul2.jpg"}
                ]
            },
            "uluwatu": {
                category: "Tours",
                title: "Uluwatu and South Beach Tour",
                price: "Starting at IDR 750,000.00",
                description: "HIGHLIGHTS:<br>- Take epic photos at Bali's most popular landmarks such as the Garuda Wisnu Kencana Statue<br>- Visit one of the most beautiful beaches in Bali, the Padang Padang Beach<br>- Marvel at the stunning one of the most iconic Uluwatu Temple and you have a chance to enjoy Kecak Fire Dance as the sunset over the horizon<br>- Seafood dinner at Jimbaran bay is another optional destination to complete your day before drop off at your accommodation (dinner is optional) <br>- Enjoy air-conditioned transport with hotel pick up, accompanied by your friendly private driver <br><br>ITINERARY:<br>- Garuda Wisnu Kencana Cultural Park<br>- Padang Padang Beach<br>- Uluwatu Temple<br>- Kecak & Fire dance<br>- Dinner at Jimbaran Bay (optional) <br><br>DURATION:<br>Approximately 8 Hours (depending on traffic and weather conditions) <br><br>TOUR PRICE:<br>USD 40 / Car (1pax up to 6pax) <br><br>INCLUDED:<br>- English Speaking Driver<br>- Fuel<br>- Parking /Toll fees<br>- Mineral water<br><br>EXCLUDED:<br>- Entrance fees<br>- Other personal expenses<br>- Tips and gratuities (optional)<br><br>NOTES:<br>You may customize your itinerary and get the chance to do extra activities and sightseeing in a day. The activities you can combine with Uluwatu and South Beach tour are:<br>- Water sports experience at Tanjung Benoa<br>- Turtle conservation island<br>- Spa<br>- Etc.",
                images: [
                    {src: "images/Uluwatu.jpg"},
                    {src: "images/Uluwatu2.jpg"},
                    {src: "images/Uluwatu3.jpg"}
                ]
            },
            "most-instagrammable": {
                category: "Tours",
                title: "Bali Most Instagrammable Tour",
                price: "Starting at IDR 600,000.00",
                description: "HIGHLIGHTS:<br>- Join the Bali most instagrammable tour with a visit to the famous Lempuyang Temple (aka. Gate to Heaven), Lahangan Sweet and many more! <br>- Travel to the North side of Bali and visit Ulun Danu Berasal Temple, and continue to take a photo spot at Handara Gate <br>- Explore the east side of Bali to visit the iconic Tirtha Gangga Water Palace and Virgin Beach<br>- Extend your trip to Nusa Penida for another magical photo spot at Kelingking Beach, Angel Billabong, Broken Beach and Crystal Bay<br><br>ITINERARY:<br>Optional based on your interest<br><br>DURATION:<br>Approximately 8-10 Hours (depending on traffic and weather conditions) <br><br>TOURS PRICE:<br>Start from USD 40/Car (1pax up to 6pax) <br><br>INCLUDED:<br>- English Speaking Driver<br>- Fuel<br>- Parking/Toll fees<br>- Mineral water <br><br>EXCLUDED:<br>- Entrance fees<br>- Other personal expenses<br>- Tips & gratuities (optional)",
                images: [
                    {src: "images/LempuyangTemp.jpg"},
                    {src: "images/InstaTour.jpg"},
                    {src: "images/InstaTour2.jpg"}
                ]
            },
            "car-charter": {
                category: "Services",
                title: "Car Charter Services",
                price: "Starting at IDR 700,000.00",
                description: "Extra time IDR 50k/hour! <br>Comfort for 4pax with luggage or max 6pax without luggage<br><br>INCLUDE:<br>- English Speaking Driver<br>- Free tour consultations<br>- Fuel<br>- Parking/Toll fees<br>- Bottled water <br><br>EXCLUDE:<br>- Other personal expenses<br>- Tips & gratuities (optional) <br><br>NOTES:<br>West, North, and East areas of Bali will be an additional charge! ",
                images: [
                    {src: "images/Chauffeur.webp"}
                ]
            },
            "airport-hotel-transfers": {
                category: "Services",
                title: "Airport and Hotel Transfers",
                price: "Starting at IDR 150,000.00",
                description: "FROM AIRPORT TO : <br>- Kuta 150k<br>- Legian 150k<br>- Seminyak 200k<br>- Canggu 250k<br>- Pecatu 250k<br>- Tanah Lot 300k<br>- Jimbaran 150k<br>- Unggasan 250k<br>- Nusa Dua 200k<br>- Uluwatu 250k<br>- Sanur 175k<br>- Ubud Center 350k<br>- Ubud North 375k<br>- Padang Bai 400k<br>- Candidasa 400k<br>- Amed 600k<br>- Tulamben 650k<br>- Lovina 700k<br>- Pemuteran 750k<br>- Gilimanuk 850k<br><br>Hotels transfer price start from 150k<br>(All prices are in IDR.) <br><br>INCLUDED:<br>- English Speaking Driver<br>- Private air-conditioning vehicles <br>- Petrol<br>- Parking and Toll fees<br><br>EXCLUDED:<br>- Entrance fees<br>- Other personal expenses<br>- Tips & gratuities (optional) ",
                images: [
                    {src: "images/Airport.jpg"},
                    {src: "images/Resort.jpg"}
                ]
            },
            "cooking-class": {
                category: "Attractions",
                title: "Cooking Class",
                price: "Starting at IDR 525,000.00",
                description: "HIGHLIGHT:<br>- Learn to cook some of the most well-known Balinese dishes from the cooking class Ubud<br>- Get to know the history of various Balinese meals while being surrounded by Ubud's natural beauty<br>- Immerse yourself in Ubud's local market scene and pick up your ingredients<br>- Taste your creation and take the rest of your dishes home after the class! <br><br>PRICE <br>Start from USD 35/pax<br><br>INCLUDED:<br>- Balinese signature dishes<br>- All ingredients for the cooking class<br>- Cooking equipment<br>- Welcome drink<br>- Local market tour<br>- Paddy field tour<br>- Visit a Balinese traditional house<br>- Copy of recipes<br><br>EXCLUDED:<br>- Transportation to meet up location<br>- Other personal expenses<br>- Tips & gratuities (optional) ",
                images: [
                    {src: "images/CookingClass.jpg"}
                ]
            },
            "elephant-expedition": {
                category: "Attractions",
                title: "Elephant Expedition at Bali Zoo",
                price: "Starting at IDR 750,000.00",
                description: "HIGHLIGHTS:<br> - Riding an elephant provides a rare and unforgettable way to interact closely with one of the world's largest and most intelligent animals.<br>- The expedition often takes you through beautiful landscapes such as lush forests, rivers, and open plains, offering a unique perspective on the natural environment.<br>- Many elephant expeditions are guided by locals who share fascinating insights into the region's history, culture, and the elephants themselves.<br>- Participating in a well-managed expedition can support conservation efforts, helping to protect elephants and their habitats.<br>- Learn about elephant behavior, biology, and the challenges they face in the wild, enhancing awareness and appreciation for these majestic creatures.<br><br>PRICE:<br>Adult USD 67<br>Child USD 50<br><br>INCLUDED:<br>- Zoo admission<br>- Elephant ride<br>- Jungle splash water play<br>- Animal encounter<br>- Insurance<br><br>EXCLUDED:<br>- Transportation to meet up location<br>- Other personal expenses<br>- Tips &gratuities (optional) <br><br>WHAT TO BRING:<br>- Change of clothes<br>- Sunscreen<br>- Caps or Hats<br>- Swimwear<br>- Cash<br><br>NOTES:<br>- Elephant expeditions approximately take 20 minutes to ride<br>- Rate and schedules subject to change without prior notice",
                images: [
                    {src: "images/Elephant.jpg"}
                ]
            },
            "orangutan-breakfast": {
                category: "Attractions",
                title: "Breakfast With Orangutans",
                price: "Starting at IDR 450,000.00",
                description: "HIGHLIGHTS:<br>- 600+ animals over 65+ species await you at the most loved Bali Zoo, where you'll interact with them, learn about them, and dine with them.<br>- Enjoy a yummy breakfast spread, with fruits, freshly baked bread, pancakes, etc. with orangutans to keep you company and show you how they chill out.<br>- Meet, greet, and interact with animals, as you learn how to handle them, and feed them just like the animal ambassadors does. <br><br>PRICE: <br>Adult USD 43<br>Child USD 30<br><br>INCLUDED:<br>- Zoo admission<br>- Elephant ride<br>- Jungle splash waterplay<br>- Animal encounter<br>- Insurance<br><br>EXCLUDED:<br>- Transportation to meet up location<br>- Other personal expenses<br>- Tips & gratuities (optional) <br><br>WHAT TO BRING:<br>- Change of clothes<br>- Sunscreen<br>- Caps or Hats<br>- Swimwear<br>- Cash<br><br>NOTES:<br>- Breakfast is open from 08.00 am - 10.00 am and last seating is 09.00 am",
                images: [
                    {src: "images/Orangutans.jpg"}
                ]
            },
            "watersports": {
                category: "Attractions",
                title: "Watersports Experience at Tanjung benoa",
                price: "Starting at IDR 250,000.00",
                description: "HIGHLIGHTS:<br>- Level up your vacation in Bali and try some thrilling watersports at Tanjung Benoa! <br>- Choose from a variety of exciting activities including parasailing, banana boat riding, fly fishing, jet skiing, sea walking and more! <br><br>PRICE:<br>Start from USD 17/pax<br><br>INCLUDED:<br>- Basic insurance<br>- Your choices of watersports activity<br><br>EXCLUDED:<br>- Transportation to meet up location<br>- Other personal expenses<br>- Tips & gratuities (optional) <br><br>WHAT TO BRING:<br>- Change of clothes<br>- Sunscreen<br>- Caps or Hats<br>- Swimwear<br>- Cash<br>- Comfortable footwear",
                images: [
                    {src: "images/Watersports.jpg"}
                ]
            },
            "jewelry-class": {
                category: "Attractions",
                title: "Jewelry Making Class",
                price: "Starting at IDR 600,000.00",
                description: "HIGHLIGHTS:<br>Learn traditional techniques from a jewelry master<br>- Craft your idea into personalized wearable silver jewelry<br>- Create a unique art piece out of 10 grams of silver<br>- Enjoy meeting the locals and learning about traditional crafting<br><br>PRICE:<br>USD 40/Pax<br><br>INCLUDED:<br>- Include a maximum of 10 grams of silver (extra charge USD 2/grams) <br>- Mineral water, soft drinks, and snacks<br>- Experienced instructor<br>- Duration 2-3 hours<br><br>EXCLUDED:<br>- Transportation to meet up location<br>- Other personal expenses<br>- Tips & gratuities (optional) <br><br>NOTES:<br>- One person one design<br>- Additional cost for using gemstone",
                images: [
                    {src: "images/Jewelry.jpg"}
                ]
            },
            "white-water-rafting": {
                category: "Attractions",
                title: "White Water Rafting",
                price: "Starting at IDR 550,000.00",
                description: "HIGHLIGHTS:<br>- Cool off from Bali's heat by going to white water rafting, Bali's top adventure<br>- See the lush rainforest, stunning waterfalls, and breathtaking gorges in the surrounding areas<br>- Follow experienced and friendly guides who will make sure that you have fun while keeping you safe <br><br>PRICE:<br>USD 40 /pax (minimum 2pax) <br><br>INCLUDED:<br>- English-speaking guide<br>- Lunch<br>- All necessary equipment<br>- All safety gear<br>- Insurance provided by the operator<br>- Showers, changing rooms, and towels<br>- Rafting activity, approximately 2 hours<br><br>EXCLUDED:<br>- Transportation to meet up location<br>- Other personal expenses<br>- Tips & gratuities (optional) <br><br>WHAT TO BRING:<br>- Change of clothes<br>- Sunscreen<br>- Swimwear<br>- Backpack<br>- Camera<br>- Carry-on bag for wet clothes<br>- Beware of clothes with unfastened colors that may run",
                images: [
                    {src: "images/Rafting.jpg"}
                ]
            },
            "atv-quad-bike": {
                category: "Attractions",
                title: "ATV Quad Bike",
                price: "Starting at IDR 550,000.00",
                description: "HIGHLIGHTS:<br>- Try out Bali's challenging track to get your adrenaline pumping! <br>- Discover the nature of Bali through the longest ATV Quad Bike track <br>- Explore the natural landscape dotted with rice fields, jungles, rivers and local villages<br>- Be guided through the track by an experienced and professional guide<br>- Challenge yourself by traversing slopes, steep inclines, and bumpy terrain<br>- A combo package of ATV and White Water Rafting is also available! <br><br>PRICE:<br>- USD 40/Single<br>- USD 50/Tandem<br><br>INCLUDED:<br>- Professional guide<br>- Refreshment<br>- Lunch <br>- Shower room<br>- All necessary safety equipment<br>- Insurance provided by the operator<br>- Safety orientation<br>- Bath towels<br>- 1,5 - 2 hours ATV Quad ride<br><br>EXCLUDED:<br>- Transportation to meet up location<br>- Other personal expenses<br>- Tips & gratuities (optional) <br><br>WHAT TO BRING:<br>- Change of clothes<br>- Sunscreen<br>- Toiletries<br>- Camera<br>- Cash <br><br>WHAT TO WEAR<br>- Light and comfortable clothing (preferably dry-fit material) <br><br>NOTES:<br>- Participants must be aged 12+ to participate in this activity<br>- Tandem (1 person will be the driver and 1 person as a passenger on ATV) <br>- Single (1 person on ATV) <br>- The meal is buffet-style ",
                images: [
                    {src: "images/ATV.jpg"}
                ]
            }
        };
        const detailsTitle = document.querySelector("#details-gallery-title");
        const detailsCategory = document.querySelector("#details-category");
        const detailsPrice = document.querySelector("#details-price");
        const detailsDescription = document.querySelector("#details-description");
        const detailsMessageText = document.querySelector("#details-message-text");
        const detailsBookingLink = document.querySelector(".details-inquiry");
        const carousel = detailsPage.querySelector(".details-carousel");
        const slidesContainer = carousel.querySelector(".details-slides");
        const dotsContainer = carousel.querySelector(".details-carousel-dots");
        const requestedDetailId = new URLSearchParams(window.location.search).get("id");
        const detail = requestedDetailId && Object.prototype.hasOwnProperty.call(detailItems, requestedDetailId)
            ? detailItems[requestedDetailId]
            : null;

        if (detail && detail.images.length > 0) {
            const descriptionParts = detail.description.split(/<br\s*\/?>|\r\n?|\n/gi);
            descriptionParts.forEach((part, index) => {
                if (index > 0) {
                    detailsDescription.appendChild(document.createElement("br"));
                }
                detailsDescription.appendChild(document.createTextNode(part));
            });
            detailsTitle.textContent = detail.title;
            detailsCategory.textContent = detail.category;
            detailsPrice.textContent = detail.price;
            detailsMessageText.parentElement.hidden = true;
            carousel.hidden = false;
            carousel.setAttribute("aria-label", `${detail.title} images`);
            document.title = `${detail.title} | The Beyond Bali`;

            if (detailsBookingLink) {
                let bookingPage = "booking.html";
                if (requestedDetailId === "car-charter") {
                    bookingPage = "booking-car-charter.html";
                } else if (requestedDetailId === "airport-hotel-transfers") {
                    bookingPage = "booking-airport-transfer.html";
                } else if (detail.category === "Attractions") {
                    bookingPage = "booking-attractions.html";
                }
                detailsBookingLink.href = `${bookingPage}?experience=${encodeURIComponent(requestedDetailId)}`;
            }

            const slides = detail.images.map((image, index) => {
                const slide = document.createElement("figure");
                slide.className = "details-slide";
                slide.setAttribute("aria-roledescription", "slide");
                slide.setAttribute("aria-label", `${index + 1} of ${detail.images.length}`);
                if (index > 0) {
                    slide.hidden = true;
                }

                const img = document.createElement("img");
                img.src = image.src;
                img.alt = image.alt;
                slide.appendChild(img);
                slidesContainer.appendChild(slide);

                const dot = document.createElement("button");
                dot.type = "button";
                dot.setAttribute("aria-label", `Show image ${index + 1} of ${detail.images.length}`);
                dot.setAttribute("aria-pressed", String(index === 0));
                dotsContainer.appendChild(dot);
                return slide;
            });
            const dots = Array.from(dotsContainer.querySelectorAll("button"));
            const previousButton = carousel.querySelector(".details-carousel-previous");
            const nextButton = carousel.querySelector(".details-carousel-next");
            if (slides.length < 2) {
                previousButton.hidden = true;
                nextButton.hidden = true;
                dotsContainer.hidden = true;
            }

            let currentSlide = 0;

            const showSlide = (index) => {
                currentSlide = (index + slides.length) % slides.length;
                slides.forEach((slide, slideIndex) => {
                    const isActive = slideIndex === currentSlide;
                    slide.hidden = !isActive;
                    slide.classList.toggle("is-active", isActive);
                    dots[slideIndex].setAttribute("aria-pressed", String(isActive));
                });
            };

            previousButton.addEventListener("click", () => showSlide(currentSlide - 1));
            nextButton.addEventListener("click", () => showSlide(currentSlide + 1));
            dots.forEach((dot, index) => {
                dot.addEventListener("click", () => showSlide(index));
            });
        } else {
            carousel.hidden = true;
            detailsMessageText.textContent = requestedDetailId
                ? "That experience could not be found. Browse the catalog to choose another."
                : "Choose a tour, service, or attraction to see its details.";
        }
    }

    const whatsappNumber = "6287850073999";
    const bookingForm = document.querySelector(".booking-form");
    if (bookingForm) {
        const requestedExperience = new URLSearchParams(window.location.search).get("experience");
        if (requestedExperience) {
            bookingForm.querySelectorAll('input[type="checkbox"]').forEach((checkbox) => {
                if (checkbox.value === requestedExperience) {
                    checkbox.checked = true;
                }
            });
        }

        const fieldLabels = {
            "name": "Full Name",
            "phone-num": "Phone Number",
            "reservation-date": "Reservation Date",
            "reservation-time": "Reservation Time",
            "flight-number": "Flight Number",
            "pickup-location": "Pickup Location",
            "dropoff-location": "Dropoff Location",
            "car-type": "Preferred Car Type",
            "duration": "Charter Duration (hours)",
            "passengers": "Amount of Participants",
            "tour": "Tour",
            "attraction": "Attraction",
            "message": "Additional Booking Details"
        };

        bookingForm.addEventListener("submit", (event) => {
            event.preventDefault();

            if (!bookingForm.checkValidity()) {
                bookingForm.reportValidity();
                return;
            }

            const checkboxGroups = Array.from(bookingForm.querySelectorAll('fieldset input[type="checkbox"]'));
            const selectedCheckboxes = checkboxGroups.filter((checkbox) => checkbox.checked);
            if (checkboxGroups.length > 0 && selectedCheckboxes.length === 0) {
                checkboxGroups[0].setCustomValidity("Please choose at least one option.");
                checkboxGroups[0].reportValidity();
                checkboxGroups.forEach((checkbox) => {
                    checkbox.addEventListener("change", () => {
                        checkboxGroups.forEach((item) => item.setCustomValidity(""));
                    }, { once: true });
                });
                return;
            }

            const bookingTitle = bookingForm.closest("section").querySelector("h1").textContent.trim();
            const bookingType = bookingTitle
                .replace(/^Book an /i, "")
                .replace(/^Book a /i, "")
                .replace(/^Book /i, "");
            const lines = [
                "Hello The Beyond Bali!",
                "",
                `Booking Type: ${bookingType}`,
                ""
            ];
            const processedNames = new Set();

            Array.from(bookingForm.elements).forEach((control) => {
                if (!control.name || processedNames.has(control.name) || control.type === "button") {
                    return;
                }
                processedNames.add(control.name);

                if (control.type === "checkbox") {
                    const selectedLabels = checkboxGroups
                        .filter((checkbox) => checkbox.name === control.name && checkbox.checked)
                        .map((checkbox) => checkbox.closest("label").textContent.trim());
                    if (selectedLabels.length > 0) {
                        lines.push(`${fieldLabels[control.name]}: ${selectedLabels.join(", ")}`);
                    }
                    return;
                }

                const value = control.type === "select-one"
                    ? control.options[control.selectedIndex].text
                    : control.value.trim();
                if (value) {
                    lines.push(`${fieldLabels[control.name] || control.name}: ${value}`);
                }
            });

            window.location.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
        });
    }

    const contactForm = document.querySelector("#contactForm");
    if (!contactForm) {
        return;
    }

    const formStatus = contactForm.querySelector("#formStatus");

    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        const name = contactForm.elements.name.value.trim();
        const email = contactForm.elements.email.value.trim();
        const message = contactForm.elements.message.value.trim();
        const lines = [
            "Hello The Beyond Bali!",
            "",
            `Full Name: ${name}`,
            `Email Address: ${email}`,
            "",
            "Message:",
            message
        ];

        formStatus.textContent = "Opening WhatsApp...";
        window.location.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
    });
});