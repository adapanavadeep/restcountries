const countriesContainer = document.getElementById("countries");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

/* Modal Elements */
const modal = document.getElementById("countryModal");
const modalBody = document.getElementById("modalBody");
const closeModal = document.getElementById("closeModal");

let allCountries = [];

/* Fetch Countries */
async function fetchCountries() {
    try {
        const response = await fetch(
            "https://restcountries.com/v3.1/all?fields=name,capital,region,subregion,population,flags,languages,currencies,timezones"
        );

        if (!response.ok) {
            throw new Error("HTTP error: " + response.status);
        }

        allCountries = await response.json();
        displayCountries(allCountries);

    } catch (error) {
        console.error(error);
        countriesContainer.innerHTML =
            "<p style='color:white'>Failed to load countries.</p>";
    }
}

/* Display Countries */
function displayCountries(countries) {
    countriesContainer.innerHTML = "";

    if (!countries || countries.length === 0) {
        countriesContainer.innerHTML =
            "<p style='color:white'>No countries found.</p>";
        return;
    }

    countries.forEach(country => {
        const card = document.createElement("div");
        card.className = "country-card";

        card.innerHTML = `
            <div class="flag-box">
                <img src="${country.flags.svg}" alt="Flag of ${country.name.common}">
            </div>
            <div class="country-info">
                <h2>${country.name.common}</h2>
                <p><span>Capital:</span> ${country.capital?.[0] || "N/A"}</p>
                <p><span>Region:</span> ${country.region}</p>
                <p><span>Population:</span> ${country.population.toLocaleString()}</p>
            </div>
        `;

        /* 🔥 Open modal on card click */
        card.addEventListener("click", () => showCountryDetails(country));

        countriesContainer.appendChild(card);
    });
}

/* Show Country Details in Modal */
function showCountryDetails(country) {
    const languages = country.languages
        ? Object.values(country.languages).join(", ")
        : "N/A";

    const currencies = country.currencies
        ? Object.values(country.currencies)
              .map(c => `${c.name} (${c.symbol || ""})`)
              .join(", ")
        : "N/A";

    modalBody.innerHTML = `
        <h2>${country.name.common}</h2>
        <p><strong>Official Name:</strong> ${country.name.official}</p>
        <p><strong>Capital:</strong> ${country.capital?.[0] || "N/A"}</p>
        <p><strong>Region:</strong> ${country.region}</p>
        <p><strong>Subregion:</strong> ${country.subregion || "N/A"}</p>
        <p><strong>Population:</strong> ${country.population.toLocaleString()}</p>
        <p><strong>Languages:</strong> ${languages}</p>
        <p><strong>Currencies:</strong> ${currencies}</p>
        <p><strong>Timezones:</strong> ${country.timezones?.join(", ")}</p>
    `;

    modal.classList.remove("hidden");
}

/* Close Modal */
closeModal.addEventListener("click", () => {
    modal.classList.add("hidden");
});

modal.addEventListener("click", e => {
    if (e.target === modal) {
        modal.classList.add("hidden");
    }
});

/* Search */
function handleSearch() {
    const value = searchInput.value.toLowerCase().trim();

    if (value === "") {
        displayCountries(allCountries);
        return;
    }

    const filtered = allCountries.filter(country => {
        const name = country.name.common.toLowerCase();
        const capital = country.capital?.[0]?.toLowerCase() || "";
        return name.includes(value) || capital.includes(value);
    });

    displayCountries(filtered);
}

searchBtn.addEventListener("click", handleSearch);
searchInput.addEventListener("keyup", e => {
    if (e.key === "Enter") handleSearch();
});

fetchCountries();
