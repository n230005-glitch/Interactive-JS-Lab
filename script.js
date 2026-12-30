// MODULE 1: VARIABLES AND SCOPE

const canteenName = "RGUKT Canteen";
const gstRate = 5;

var foodItem = "Biryani";
let quantity = 2;

function showVariables() {

    let result = "Canteen: " + canteenName;

    function display() {
        let price = 150;
        result += "<br>Food: " + foodItem;
        result += "<br>Price: " + price;
        result += "<br>Quantity: " + quantity;
    }

    display();

    if (true) {
        let discount = 20;
        result += "<br>Discount: " + discount;
    }

    document.getElementById("varResult").innerHTML = result;

    console.log(canteenName, foodItem, quantity);
}

function cartScope() {
    let total = 500;

    function displayTotal() {
        console.log(total);
    }

    displayTotal();
}


// MODULE 2: FUNCTIONS

// Function Declaration
function functionDeclaration() {
    function calculateTotal(price, qty) {
        return price * qty;
    }

    document.getElementById("funResult").innerHTML =
        "Total: ₹" + calculateTotal(100, 2);
}

// Function Expression
function functionExpression() {

    const calculateGST = function(amount) {
        return amount * 0.05;
    };

    document.getElementById("funResult").innerHTML =
        "GST: ₹" + calculateGST(500);
}

// Arrow Function
function arrowFunction() {

    const calculateDiscount = (amount) => amount * 0.10;

    document.getElementById("funResult").innerHTML =
        "Discount: ₹" + calculateDiscount(500);
}

// Anonymous Function
function anonymousFunction() {

    document.getElementById("funResult").innerHTML =
        "Anonymous function executed";

}

// IIFE
function iifeFunction() {

    (function() {
        document.getElementById("funResult").innerHTML =
            "Canteen Application Initialized";
    })();

}


// MODULE 3: EVENTS

// Click Event
document.getElementById("eventBtn").addEventListener("click", function() {

    document.getElementById("eventResult").innerHTML =
        "Button clicked successfully";

});

// Double Click Event
document.getElementById("eventBtn").addEventListener("dblclick", function() {
    alert("Button double clicked");
});

// Mouse Events
let box = document.getElementById("mouseBox");

box.addEventListener("mouseover", function() {
    box.style.backgroundColor = "yellow";
});

box.addEventListener("mouseout", function() {
    box.style.backgroundColor = "lightblue";
});

// Keyboard Event
document.addEventListener("keydown", function(event) {
    console.log("Key pressed: " + event.key);
});

// Search Input Event
document.getElementById("search").addEventListener("input", function() {

    document.getElementById("eventResult").innerHTML =
        "You typed: " + this.value;

});

// Form Events
let nameInput = document.getElementById("studentName");

nameInput.addEventListener("focus", function() {
    nameInput.style.backgroundColor = "lightyellow";
});

nameInput.addEventListener("blur", function() {
    nameInput.style.backgroundColor = "white";
});

document.getElementById("myForm").addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Form submitted successfully");

});


// MODULE 4: EVENT TRIGGERS

let cartButton = document.getElementById("cartBtn");

function showMessage() {
    document.getElementById("triggerResult").innerHTML =
        "Item added successfully";
}

cartButton.addEventListener("click", showMessage);

// Auto Click
function autoAdd() {
    cartButton.click();
}

// Remove Event Listener
function removeEvent() {

    cartButton.removeEventListener("click", showMessage);

    document.getElementById("triggerResult").innerHTML =
        "Event listener removed";

}

// Custom Event
document.getElementById("cart").addEventListener("itemAdded", function() {

    document.getElementById("triggerResult").innerHTML =
        "Cart updated successfully";

});

function generateEvent() {

    let event = new Event("itemAdded");

    document.getElementById("cart").dispatchEvent(event);

}


// MODULE 5: POPUP BOXES

function showAlert() {
    alert("Welcome to RGUKT Canteen");
}

function confirmOrder() {

    let result = confirm("Do you want to place the order?");

    if (result) {
        alert("Order confirmed");
    } else {
        alert("Order cancelled");
    }

}

function getCustomer() {

    let name = prompt("Enter your name");

    if (name != null && name != "") {
        document.getElementById("popupResult").innerHTML =
            "Welcome " + name;
    }

}


// MODULE 6: FOOD MENU AND SHOPPING CART

let cart = [];

function addToCart(name, price) {

    let found = cart.find(item => item.name === name);

    if (found) {
        found.qty++;
    } else {
        cart.push({
            name: name,
            price: price,
            qty: 1
        });
    }

    displayCart();

    let event = new Event("itemAdded");
    document.getElementById("cart").dispatchEvent(event);

}

// Display Cart
function displayCart() {

    let output = "";
    let total = 0;

    cart.forEach(function(item, index) {

        let subtotal = item.price * item.qty;

        total += subtotal;

        output += "<p>" + item.name;
        output += " - ₹" + item.price;
        output += " x " + item.qty;
        output += " = ₹" + subtotal;

        output += ' <button onclick="increase(' + index + ')">+</button>';

        output += ' <button onclick="decrease(' + index + ')">-</button>';

        output += ' <button onclick="removeItem(' + index + ')">Remove</button>';

        output += "</p>";

    });

    if (cart.length == 0) {
        output = "No items added.";
    }

    document.getElementById("cart").innerHTML = output;

    let gst = total * gstRate / 100;

    // Arrow Function for Discount
    const calculateDiscount = (amount) => amount * 0.10;

    let discount = calculateDiscount(total);

    let finalBill = total + gst - discount;

    document.getElementById("total").innerHTML =
        "Total: ₹" + total;

    document.getElementById("gst").innerHTML =
        "GST (5%): ₹" + gst;

    document.getElementById("discount").innerHTML =
        "Discount (10%): ₹" + discount;

    document.getElementById("final").innerHTML =
        "Final Bill: ₹" + finalBill;

}

// Increase Quantity
function increase(index) {
    cart[index].qty++;
    displayCart();
}

// Decrease Quantity
function decrease(index) {

    cart[index].qty--;

    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }

    displayCart();
}

// Remove Item
function removeItem(index) {
    cart.splice(index, 1);
    displayCart();
}

// Place Order
function placeOrder() {

    if (cart.length == 0) {
        alert("Please add food items first");
        return;
    }

    let result = confirm("Do you want to place the order?");

    if (result) {

        let name = prompt("Enter your name");

        if (name == null || name.trim() == "") {
            alert("Please enter your name");
            return;
        }

        alert("Thank you " + name + "! Order placed successfully.");

        cart = [];
        displayCart();

    } else {

        alert("Order cancelled");

    }

}


// Search Food
document.getElementById("foodSearch").addEventListener("input", function() {

    let searchValue = this.value.toLowerCase();

    let foods = document.getElementsByClassName("food");

    for (let i = 0; i < foods.length; i++) {

        let foodName = foods[i].innerText.toLowerCase();

        if (foodName.includes(searchValue)) {
            foods[i].style.display = "block";
        } else {
            foods[i].style.display = "none";
        }

    }

});


// Initialize Application using IIFE
(function() {

    console.log("RGUKT Canteen Application Started");

})();

// FULL WEBSITE PARTICLES EFFECT

particlesJS("particles-js", {

    particles: {
        number: {
            value: 70,
            density: {
                enable: true,
                value_area: 800
            }
        },

        color: {
            value: "#ff00ff"
        },

        shape: {
            type: "circle"
        },

        opacity: {
            value: 0.6,
            random: true
        },

        size: {
            value: 3,
            random: true
        },

        line_linked: {
            enable: true,
            distance: 150,
            color: "#ff00ff",
            opacity: 0.4,
            width: 1
        },

        move: {
            enable: true,
            speed: 2,
            direction: "none",
            random: false,
            straight: false,
            out_mode: "out"
        }
    },

    interactivity: {
        detect_on: "window",

        events: {
            onhover: {
                enable: true,
                mode: "grab"
            },

            onclick: {
                enable: true,
                mode: "push"
            },

            resize: true
        },

        modes: {
            grab: {
                distance: 180,
                line_linked: {
                    opacity: 0.8
                }
            },

            push: {
                particles_nb: 5
            }
        }
    },

    retina_detect: true

});


// PARTICLES REACT TO BUTTON CLICKS

document.addEventListener("click", function(event) {

    if (event.target.closest("button")) {

        console.log("Button clicked - website action continues");

    }

});


VanillaTilt.init(document.querySelectorAll(".food-card"), {
    max: 15,
    speed: 400,
    glare: true,
    "max-glare": 0.3
});