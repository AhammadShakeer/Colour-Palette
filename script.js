const generateBtn=document.getElementById('genrt-btn');
const colourContainer = document.querySelector('.colour-container');
const cpy = document.querySelector('.copy-btn')

generateBtn.addEventListener('click',generatePalette);
colourContainer.addEventListener('click',function(e)
{
    if(e.target.classList.contains("copy-btn"))
    {
        const hexValue = e.target.previousElementSibling.textContent
        navigator.clipboard.writeText(hexValue)
        .then(()=> showSucess(e.target))
        .catch((err)=>console.log(err));
    }
    else if(e.target.classList.contains("color"))
    {
        const hexValue = e.target.nextElementSibling.querySelector(".hex-val").textContent;
        navigator.clipboard
        .writeText(hexValue)
        .then(()=>showSucess(e.target.nextElementSibling.querySelector(".copy-btn")))
        .catch((err)=>console.log(err))
    }
})

function showSucess(element)
{
    element.classList.remove("far","fa-copy")
    element.classList.add("fas","fa-check")
    element.style.color="#48bb78"
    setTimeout(()=>
    {
        element.classList.remove("fas","fa-check");
        element.classList.add("far","fa-copy")
    },1000)
}
function generatePalette()
{
    const colors=[];
    for(let i=0;i<6;i++)
    {
        colors.push(generateRandomColour());
    }
    updatePaletteDisplay(colors);
}

function generateRandomColour()
{
    const letters="0123456789ABCDEF"
    let color="#";
    for(let i=0;i<6;i++)
    {
        color += letters[Math.floor(Math.random()*16)];
    }
    return color;
}
function updatePaletteDisplay(colors)
{
    const colorBox=document.querySelectorAll('.colour-box');
    colorBox.forEach((box,index) =>
    {
        const color= colors[index]
        const colorDiv = box.querySelector('.colur')
        const hexvalue = box.querySelector('.hex-val');
        colorDiv.style.backgroundColor = color;
        hexvalue.textContent=color;
    })
}
generatePalette();