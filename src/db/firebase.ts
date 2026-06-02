import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyDL0tPYLMlSu31P165sZZfxGu21FxijFRI",
    authDomain: "shopshop-88bbc.firebaseapp.com",
    projectId: "shopshop-88bbc",
    storageBucket: "shopshop-88bbc.firebasestorage.app",
    messagingSenderId: "633749872797",
    appId: "1:633749872797:web:b514724ad14834819bb474",
};

const app = initializeApp(firebaseConfig);
const firestore = getFirestore(app);

// Skrypt do wgrania danych (np. w pliku uploadData.js lub w komponencie React)
import { collection, doc, writeBatch } from "firebase/firestore";

const uploadSampleData = async () => {
    const batch = writeBatch(firestore);

    // --- DANE KATEGORII ---
    const categoriesData = [
        { id: "elektronika", name: "Elektronika", slug: "elektronika" },
        { id: "moda-damska", name: "Moda Damska", slug: "moda-damska" },
        { id: "moda-meska", name: "Moda Męska", slug: "moda-meska" },
        { id: "dom-i-ogrod", name: "Dom i Ogród", slug: "dom-i-ogrod" },
        {
            id: "sport-i-rekreacja",
            name: "Sport i Rekreacja",
            slug: "sport-i-rekreacja",
        },
        { id: "ksiazki", name: "Książki", slug: "ksiazki" },
        { id: "zabawki", name: "Zabawki", slug: "zabawki" },
        {
            id: "zdrowie-i-uroda",
            name: "Zdrowie i Uroda",
            slug: "zdrowie-i-uroda",
        },
    ];

    categoriesData.forEach((category) => {
        const categoryRef = doc(firestore, "categories", category.id);
        batch.set(categoryRef, { name: category.name, slug: category.slug });
    });

    // --- DANE PRODUKTÓW (30 przykładów) ---
    const productsData = [
        {
            name: "Smartfon Galaxy X Ultra",
            description:
                "Najnowszy model smartfona z ekranem AMOLED i zaawansowanym systemem kamer.",
            currentPrice: 499999, // 4999.99
            category_id: "elektronika",
            imageUrls: [],
        },
        {
            name: "Bezprzewodowe Słuchawki ProMax",
            description:
                "Słuchawki z aktywną redukcją szumów, krystalicznym dźwiękiem i komfortowym dopasowaniem.",
            currentPrice: 89999, // 899.99
            category_id: "elektronika",
            imageUrls: [],
        },
        {
            name: "Laptop UltraBook 14",
            description: "Lekki i wydajny laptop idealny do pracy i nauki.",
            currentPrice: 379999, // 3799.99
            category_id: "elektronika",
            imageUrls: [],
        },
        {
            name: "Smartwatch Seria 8",
            description:
                "Zaawansowany smartwatch z monitoringiem zdrowia i płatnościami zbliżeniowymi.",
            currentPrice: 129999, // 1299.99
            category_id: "elektronika",
            imageUrls: [],
        },
        {
            name: "Telewizor QLED 65 cali",
            description:
                "Telewizor 4K QLED z inteligentnymi funkcjami i kinowym obrazem.",
            currentPrice: 649999, // 6499.99
            category_id: "elektronika",
            imageUrls: [],
        },
        {
            name: "Sukienka Koktajlowa Elegance",
            description:
                "Elegancka sukienka idealna na specjalne okazje, podkreślająca sylwetkę.",
            currentPrice: 34999, // 349.99
            category_id: "moda-damska",
            imageUrls: [],
        },
        {
            name: "Spódnica Midi Kwiatowa",
            description:
                "Lekka spódnica midi z delikatnym wzorem kwiatowym, idealna na lato.",
            currentPrice: 12999, // 129.99
            category_id: "moda-damska",
            imageUrls: [],
        },
        {
            name: "Sweter Kaszmirowy Premium",
            description:
                "Miękki i ciepły sweter wykonany z wysokiej jakości kaszmiru.",
            currentPrice: 59999, // 599.99
            category_id: "moda-damska",
            imageUrls: [],
        },
        {
            name: "Torebka Skórzana City",
            description:
                "Stylowa torebka skórzana z wieloma przegródkami, idealna do codziennego użytku.",
            currentPrice: 44999, // 449.99
            category_id: "moda-damska",
            imageUrls: [],
        },
        {
            name: "Bluzka Jedwabna z Falbanką",
            description:
                "Wyrafinowana bluzka z jedwabiu z eleganckimi falbankami, idealna do biura.",
            currentPrice: 22999, // 229.99
            category_id: "moda-damska",
            imageUrls: [],
        },
        {
            name: "Koszula Męska Slim Fit",
            description:
                "Elegancka koszula bawełniana o kroju slim fit, doskonała do garnituru.",
            currentPrice: 17999, // 179.99
            category_id: "moda-meska",
            imageUrls: [],
        },
        {
            name: "Spodnie Chino Komfort",
            description:
                "Wygodne spodnie chino wykonane z elastycznego materiału, idealne na co dzień.",
            currentPrice: 14999, // 149.99
            category_id: "moda-meska",
            imageUrls: [],
        },
        {
            name: "Kurtka Jeansowa Klasyczna",
            description:
                "Ponadczasowa kurtka jeansowa, która pasuje do każdej stylizacji.",
            currentPrice: 28999, // 289.99
            category_id: "moda-meska",
            imageUrls: [],
        },
        {
            name: "T-shirt Bawełniany Basic",
            description:
                "Miękki i trwały T-shirt z czystej bawełny, dostępny w wielu kolorach.",
            currentPrice: 4999, // 49.99
            category_id: "moda-meska",
            imageUrls: [],
        },
        {
            name: "Pasek Skórzany Elegant",
            description: "Wysokiej jakości pasek skórzany z solidną klamrą.",
            currentPrice: 9999, // 99.99
            category_id: "moda-meska",
            imageUrls: [],
        },
        {
            name: "Kosiarka Robotyczna SmartMow",
            description:
                "Inteligentna kosiarka automatyczna, która zadba o Twój trawnik.",
            currentPrice: 259999, // 2599.99
            category_id: "dom-i-ogrod",
            imageUrls: [],
        },
        {
            name: "Zestaw Mebli Ogrodowych Modena",
            description:
                "Komfortowy zestaw wypoczynkowy na taras lub do ogrodu.",
            currentPrice: 189999, // 1899.99
            category_id: "dom-i-ogrod",
            imageUrls: [],
        },
        {
            name: "Grill Gazowy Elite 3000",
            description:
                "Wydajny grill gazowy z trzema palnikami i dodatkowym rusztem.",
            currentPrice: 99999, // 999.99
            category_id: "dom-i-ogrod",
            imageUrls: [],
        },
        {
            name: "Odkurzacz Pionowy Bezprzewodowy",
            description:
                "Lekki i mocny odkurzacz bezprzewodowy do szybkiego sprzątania.",
            currentPrice: 67999, // 679.99
            category_id: "dom-i-ogrod",
            imageUrls: [],
        },
        {
            name: "Zestaw Roślin Doniczkowych Tropik",
            description:
                "Trzy egzotyczne rośliny doniczkowe, które ożywią każde wnętrze.",
            currentPrice: 15999, // 159.99
            category_id: "dom-i-ogrod",
            imageUrls: [],
        },
        {
            name: "Rower Górski XT500",
            description:
                "Wytrzymały rower górski z amortyzacją, idealny na trudne szlaki.",
            currentPrice: 219999, // 2199.99
            category_id: "sport-i-rekreacja",
            imageUrls: [],
        },
        {
            name: "Hantle Regulowane 20kg",
            description:
                "Zestaw regulowanych hantli do efektywnego treningu siłowego w domu.",
            currentPrice: 49999, // 499.99
            category_id: "sport-i-rekreacja",
            imageUrls: [],
        },
        {
            name: "Zestaw do Nurkowania Pro",
            description:
                "Maska, fajka i płetwy dla początkujących i zaawansowanych nurków.",
            currentPrice: 32999, // 329.99
            category_id: "sport-i-rekreacja",
            imageUrls: [],
        },
        {
            name: "Książka: Opowieści z Narni",
            description:
                "Klasyczna powieść fantasy dla dzieci i dorosłych, wydanie kolekcjonerskie.",
            currentPrice: 5999, // 59.99
            category_id: "ksiazki",
            imageUrls: [],
        },
        {
            name: "E-Book: Sekrety Produktywności",
            description:
                "Poradnik, który pomoże Ci efektywniej zarządzać czasem i zwiększyć produktywność.",
            currentPrice: 2999, // 29.99
            category_id: "ksiazki",
            imageUrls: [],
        },
        {
            name: "Puzzle 1000 elementów: Zamek Neuschwanstein",
            description:
                "Wysokiej jakości puzzle przedstawiające słynny bawarski zamek.",
            currentPrice: 7999, // 79.99
            category_id: "zabawki",
            imageUrls: [],
        },
        {
            name: "Zestaw Klocków Konstrukcyjnych XXL",
            description:
                "Duży zestaw klocków umożliwiający budowanie skomplikowanych konstrukcji.",
            currentPrice: 18999, // 189.99
            category_id: "zabawki",
            imageUrls: [],
        },
        {
            name: "Krem Nawilżający z Kwasem Hialuronowym",
            description:
                "Intensywnie nawilżający krem do twarzy z wysoką zawartością kwasu hialuronowego.",
            currentPrice: 8499, // 84.99
            category_id: "zdrowie-i-uroda",
            imageUrls: [],
        },
        {
            name: "Zestaw Pędzli do Makijażu Pro",
            description:
                "Komplet 12 profesjonalnych pędzli do makijażu z syntetycznego włosia.",
            currentPrice: 13999, // 139.99
            category_id: "zdrowie-i-uroda",
            imageUrls: [],
        },
        {
            name: "Suplement Diety Omega-3",
            description:
                "Wysokiej jakości suplement diety zawierający kwasy Omega-3 dla zdrowia serca i mózgu.",
            currentPrice: 6999, // 69.99
            category_id: "zdrowie-i-uroda",
            imageUrls: [],
        },
    ];

    try {
        console.log("Rozpoczynam wgrywanie danych do Firestore...");

        // Wgrywanie kategorii
        console.log("Dodawanie kategorii...");
        for (const category of categoriesData) {
            const categoryRef = doc(firestore, "categories", category.id);
            batch.set(categoryRef, {
                name: category.name,
                slug: category.slug,
            });
        }

        // Wgrywanie produktów
        console.log("Dodawanie produktów...");
        for (const product of productsData) {
            const productRef = doc(collection(firestore, "products")); // Automatyczne ID dla produktu
            const categoryDocRef = doc(
                firestore,
                "categories",
                product.category_id,
            ); // Tworzenie DocumentReference
            batch.set(productRef, {
                name: product.name,
                description: product.description,
                currentPrice: product.currentPrice,
                categoryRef: categoryDocRef,
                imageUrls: product.imageUrls,
            });
        }

        await batch.commit();
        console.log("WSZYSTKIE DANE ZOSTAŁY POMYŚLNIE DODANE DO FIRESTORE!");
    } catch (error) {
        console.error("Błąd podczas dodawania danych do Firestore:", error);
        console.error(
            "Upewnij się, że masz poprawnie skonfigurowane Firebase i reguły bezpieczeństwa Firestore zezwalają na zapisy.",
        );
    }
};

export default uploadSampleData; // Eksportuj funkcję, aby móc ją wywołać

export { app, firestore };
