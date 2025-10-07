/*const userData = { nombre: "juan", edad: 30};

const getUserName = new Promise ((res, rej) => {

    if (userData){
        res(userData);
    }else {
        rej("user not found");
    }
});

getUserName
.then((userName) => console.log ("usuario: ", userName.nombre))
.catch((errorMsg) => console.error(errorMsg));*/

const productos = {nombre: "monitor", precio: 1200};

function getProduct(productos){
    return new Promise(res => {
        setTimeout(()=> res (productos), 2000);
    });
    }

    async function showProducts(productos) {
        console.log("cargando...");

        const product = await getProduct(productos)

        console.log(`producto: ${product.nombre}\n precio: ${product.precio}`);
    }
    showProducts(productos)