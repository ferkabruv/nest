# Energy Drinks API Dokumentáció

Ez a Node.js alapú REST API Express és MySQL használatával készült,
amely energiaitalok kezelését teszi lehetővé (CRUD műveletek).

## Használt technológiák

-   **Node.js**
-   **Express.js**
-   **MySQL (mysql2/promise csomag)**

## Indítás

1.  Telepítsd a függőségeket:

    ``` bash
    npm install express mysql2
    ```

2.  Indítsd el a szervert:

    ``` bash
    node index.js
    ```

    Az API alapértelmezetten a `http://localhost:3000` címen érhető el.

## Adatbázis

Az API az `energy_drinks` nevű adatbázist használja. A táblának a
következő szerkezettel kell rendelkeznie:

``` sql
CREATE TABLE energy_drinks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    brand VARCHAR(255) NOT NULL,
    caffeine INT NOT NULL,
    sugar_free BOOLEAN NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## Végpontok

### 1. Új energiaital létrehozása

**POST** `/energy-drinks`

#### Kérés (példa):

``` json
{
  "name": "Monster Ultra",
  "brand": "Monster",
  "caffeine": 150,
  "sugar_free": true
}
```

#### Válasz (201 Created):

``` json
{
  "message": "Az energiaitalod sikeresen létrehoztad",
  "drinkId": 1
}
```

### 2. Összes energiaital lekérdezése

**GET** `/energy-drinks`

#### Válasz (200 OK):

``` json
[
  {
    "id": 1,
    "name": "Monster Ultra",
    "brand": "Monster",
    "caffeine": 150,
    "sugar_free": true,
    "created_at": "2025-10-02T12:00:00.000Z",
    "updated_at": "2025-10-02T12:00:00.000Z"
  }
]
```

### 3. Energiaital törlése

**DELETE** `/energy-drinks/:id`

#### Válasz (200 OK):

``` json
{
  "message": "Energiaital sikeresen törölve"
}
```

#### Ha nem található (404 Not Found):

``` json
{
  "error": "Energiaital nem található"
}
```

### 4. Energiaital frissítése

**PUT** `/energy-drinks/:id`

#### Kérés (példa):

``` json
{
  "name": "Red Bull",
  "brand": "Red Bull GmbH",
  "caffeine": 80,
  "sugar_free": false
}
```

#### Válasz (201 Created):

``` json
{
  "message": "A(z) 1 ID-jű energiaital sikeresen frissítve"
}
```

## Hibakezelés

-   **400 Bad Request** -- ha hiányzik kötelező mező vagy rossz típus.
-   **404 Not Found** -- ha nem található az adott ID-jű energiaital.
-   **500 Internal Server Error** -- adatbázis vagy szerverhiba esetén.

------------------------------------------------------------------------

Készítette: *Energy Drinks API*
