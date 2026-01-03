const asyncReadable = async function*(){
    let teste = 10;
    for (let index = 0; index < 1e5; index++) {
        console.log("Verificando o valor de index")
        console.log(index)
        const person = {
            id: Date.now() + index, name: `Teste - ${index}`
        }
        yield JSON.stringify(person);
        console.log("Verificando minha memoria")
        console.log(teste)
        teste = 21;
        console.log(teste)
    }
}

async function run(){
    console.log("Verificação de teste");
    let generatorFunc = asyncReadable(); 
    console.log(await generatorFunc.next());
    console.log(await generatorFunc.next());
    console.log(await generatorFunc.next());

}

run();
