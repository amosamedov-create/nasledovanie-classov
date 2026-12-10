class User {
    constructor(newName, newAge) {
      this.name = newName
      this.age = newAge
    }


    getInfo(){
        return `Имя: ${this.name} Вщзраст: ${this.age}`
    }
  }
  
  let user = new User("Amir", 16);
  let user2 = new User("Islam", 25);
  console.log(user , user2);
  


  class Admin extends User {
    constructor(newName , newAge , isAdmin){
        super(newName , newAge)
        this.isAdmin = isAdmin
    }
  }
  
  let admin = new Admin("Changa" , 16 , true)
  console.log(admin);
  


  class Granta {
    constructor(newMarka , newModel , newYear){
        this.newMarka = newMarka
        this.newModel = newModel
        this.newYear = newYear
    }
  }
  let granta = new Granta("Lada" , "Granta" , 2013)
  console.log(granta);


  class Options extends Granta{
    constructor(newMarka , newModel , newYear, FL ){
        super(newMarka , newModel , newYear)
        this.FL = FL
       
    }
  }
  let options = new Options("Lada" , "Granta" , 2025 , "FL");
  console.log(options);


  class Phone {
    constructor(newBrand) {
      this.newBrand = newBrand; 
    }
    getBrand() {
      return `Brand: ${this.newBrand}`;
    }
  }
  class Iphone extends Phone {
    constructor(newModel, newStorage, newColor) {
      super("Apple");
      this.newModel = newModel;
      this.newStorage = newStorage;
      this.newColor = newColor;
    }
  }
  let myIphone = new Iphone("16", "256GB", "Black");
  console.log(myIphone.getBrand());
  
  
  class Phone2 {
    constructor(brand) {
      this.brand = brand;
    }
  }
  
  class Samsung extends Phone {
    constructor(model, storage, color) {
      super("Samsung");
      this.model = model;
      this.storage = storage;
      this.color = color;
    }
  }
  
  let mySamsung = new Samsung("S26", "512GB", "Black");
  console.log(mySamsung.getBrand());
  
  
  