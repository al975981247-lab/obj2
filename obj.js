function cartObj() {
  let rand = randomNumbers(1, 2)

  const priceList = {
    1: {
      'Lavash': {
        info: 'big cheese',
        price: 22000
      },
      'Hot-dog': {
        info: 'mini',
        price: 15000
      },
      'Cola': {
        info: '1.5 L',
        price: 9000
      },
    },
    2: {
      'Sushi': {
        info: 'max-roll',
        price: 32000
      },
      'Soya': {
        info: '200ml',
        price: 5000
      },
    }
  }

  return priceList[rand]
}

function randomNumbers(min, max) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}

const object = cartObj()
let totalSum = 0;
let deliveryPrice = 9000;
let productList = [];

for (let productName in object) {
    let productInfo = object[productName].info;
    let productPrice = object[productName].price;
    
    productList.push(`${productName} ${productInfo}`);
    totalSum += productPrice;
}

let finalSum = totalSum + deliveryPrice;
let resultText = `Sizning buyurtmangiz: ${productList.join(', ')} | yetqazib berish xizmati bilan bo'lgan narx ${finalSum} yetkazish xaqqi (${deliveryPrice})`;

console.log(resultText);
