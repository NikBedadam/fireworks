(()=>{
    const canvas = document.getElementById("canvas-background");
    const context = canvas.getContext("2d");
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
    const drawBackground = () => {
    const gradient = context.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, "#002d62");        
    gradient.addColorStop(0.5, "#0066b2");
    gradient.addColorStop(1, "#6699cc");

    context.fillStyle = gradient;
    context.fillRect(0, 0, width, height);
};

const drawForeground = () => {
    context.fillStyle = "#13274f"; 
    context.fillRect(0, height * 0.95, width, height);

    context.fillStyle = "#002d62"; 
    context.fillRect(0, height * 0.955, width, height);
};

const numOfStars = 50;
const random = (min, max) => Math.random() * (max - min) + min;

const drawStars = () => {
    let countOfStars = numOfStars;
    context.fillStyle = '#e6e6fa';
    while (countOfStars--) {
        const x = random(25, width-50);
        const y = random(25, height * 0.5);
        const size = random(1,4);
        context.fillRect(x, y, size, size);
    }
};



drawBackground();

drawForeground();
drawStars();

})();


