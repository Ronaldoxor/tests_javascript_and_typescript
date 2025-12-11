let Retangulo = class Retangulo{
    constructor(largura,altura){
        this.altura = altura;
        this.largura = largura;
    }
    //Getter
    get area(){
        return this.calculaArea();
    }
    calculaArea(){
        return this.altura * this.largura;
    }
}

const quadrado = new Retangulo(10,10);

console.log(quadrado.area);