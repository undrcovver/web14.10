class Human 
{
    #name
    #description
    #image
    constructor(name, descr, img){
        this.#name=name;
        this.#description=descr;
        this.#image=img;
    }
    get Name()
    {
        return this.#name;
    }
    set Name(name)
    {
        this.#name = name;
    }

    get Description()
    {
        return this.#description;
    }
    set Description(descr)
    {
        this.#description = descr;
    }
    get Image()
    {
        return this.#image;
    }

}

let obj1 = new Human("Sashadidntwakeup", "это псевдоним рэп-исполнителя и модели Саши Траутвейна. Он начал свою музыкальную карьеру в 2020 году и выпустил несколько альбомов, в том числе Сам себе враг (2021) и Шизофазия (2024).", '/image/images.jpeg')
let divSt = document.getElementById("div1")
divSt.insertAdjacentHTML("beforeend", `<p>${obj1.Name}</p>`)
divSt.insertAdjacentHTML("beforeend", `<img src=${obj1.Image}></img>`)
divSt.insertAdjacentHTML("beforeend", `<p>${obj1.Description}</p>`)