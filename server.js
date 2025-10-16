const express = require('express');
const app = express();

app.listen(3000, () => {
    console.log('Listening on port 3000');
});

/**********************************************
 *            EXERCISE ONE
************************************************/
app.get('/greetings/:name', (req, res) => {
    res.send(`Welcome back, ${req.params.name}.`);
});

app.get('/greetings/', (req, res) => {
    res.send(`You're new, whats your name?`);
});


/**********************************************
 *            EXERCISE TWO
************************************************/
app.get('/roll/:number', (req, res) => {
    const number = Number(req.params.number);
    console.log(typeof number);

    if (number > 0) {
        res.send(`You rolled a ${req.params.number}.`);
    } else {
        res.send(`You need to roll a number!`);
    }

});

app.get('/roll/', (req, res) => {
    res.send(`You need to roll a number!`);
});


/**********************************************
 *            EXERCISE THREE
************************************************/
app.get('/collectibles/:index', (req, res) => {
    const collectibles = [
        { name: 'shiny ball', price: 5.95 },
        { name: 'autographed picture of a dog', price: 10 },
        { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
    ];

    const index = Number(req.params.index);
    let response;

    if (collectibles[index]) {
        response = `This is the ${collectibles[index].name}, it's invaluable, but for you, $${collectibles[index].price}.`;

    } else {
        response = `I'm afraid I don't have that in stock, come back again next week!`;
    }
    res.send(response);
});

/**********************************************
 *            EXERCISE FOUR
************************************************/

app.get('/shoes', (req, res) => {
    const shoes = [
        { name: "Birkenstocks", price: 50, type: "sandal" },
        { name: "Air Jordans", price: 500, type: "sneaker" },
        { name: "Air Mahomeses", price: 501, type: "sneaker" },
        { name: "Utility Boots", price: 20, type: "boot" },
        { name: "Velcro Sandals", price: 15, type: "sandal" },
        { name: "Jet Boots", price: 1000, type: "boot" },
        { name: "Fifty-Inch Heels", price: 175, type: "heel" }
    ];
    
    const params = req.query;
    const paramArr = Object.keys(params);
    const paramCount = paramArr.length;
    const response = [];

    console.log(`params 1: ${JSON.stringify(params)}, paramCount: ${paramCount}`);

    if (paramCount > 0) {
        const minPrice = req.query.min_price;
        const maxPrice = req.query.max_price;
        const type = req.query.type;
        const conditions = [];

        if(minPrice) {
            conditions.push(`shoe.price > ${minPrice} `);
        }

        if(maxPrice) {
            conditions.push(`shoe.price < ${maxPrice}`);
        }

        if(type) {
            conditions.push(`shoe.type ==='${type}'`);
        }

        const resStr = conditions.join(" && ");

        console.log(`response: ${resStr}`);

        for (const shoe of shoes) {
            // console.log(`shoe ${shoe.price}`);
            console.log(eval(resStr));
            // shoe.price > minPrice && shoe.price < maxPrice && type === 'boot'
            if (eval(resStr) === true) {
                response.push(shoe);
                console.log(`shoe 2: ${shoe}`);
            }
        }
    } else {
        response.push(shoes);
    }
    res.send(JSON.stringify(response, null, 2));
});