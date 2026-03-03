function describeRoom(roomName) {
    if (roomName === "entrance") {
        return "The entrance is dark and covered in dust.";
    } else if (roomName === "hallway") {
        return "The hallway feels long and creepy with flickering lights.";
    } else if (roomName === "kitchen") {
        return "The kitchen smells old and the cabinets are open.";
    } else {
        return "This room feels strange and unfamiliar.";
    }
}

console.log(describeRoom("entrance"));
console.log(describeRoom("hallway"));
console.log(describeRoom("kitchen"));
console.log(describeRoom("random"));

let exampleNode = {
    image: "images/entrance.jpg",
    text: "You stand at the entrance of the abandoned house. The door creaks behind you.",
    choices: ["Walk down the hallway", "Go into the kitchen"]
};

console.log(exampleNode.image);
console.log(exampleNode.text);
console.log(exampleNode.choices);

let storyNodes = [
    {
        image: "images/entrance.jpg",
        text: "You are at the entrance. The air feels cold and still.",
        choices: ["Go to the hallway", "Enter the kitchen"]
    },
    {
        image: "images/hallway.jpg",
        text: "You walk into a long hallway. The floorboards creak with every step.",
        choices: ["Go upstairs", "Return to entrance"]
    },
    {
        image: "images/kitchen.jpg",
        text: "The kitchen is a mess. Brocken plates cover the floor.",
        choices: ["Open the frige", "Go back to entrance"]
    },
    {
        image: "images/upstairs.jpg",
        text: "You reach the upstairs landing. Its quiet... too quiet.",
        choices: ["Enter the bedroom", "Go back downstairs"]
    }
];

function displayNode(index) {
    let node = storyNodes[index];

    let imageElement = document.getElementById("scene-image");
    let textElement = document.getElementById("scene-text");

    imageElement.src = node.image;
    textElement.textContent = node.text;
}

displayNode(0);