

// newsContainer.addEventListener('click', (e) =>{
//     if(e.target.innerText === 'Bookmark'){
//         handleBookmarks(e)
        
//     }
// })

// const handleBookmarks = (e) =>{
//     const title = e.target.parentNode.children[0].innerText;
//         const id = e.target.parentNode.id;
//         bookmark.push({
//             title: title,
//             id: id
//         })
//         displayBookmarks(bookmark)
// }

// const displayBookmarks = (bookmark) =>{
//     bookmarkContainer.innerHTML = '';
//     bookmark.forEach(book =>{
//         bookmarkContainer.innerHTML += `
//         <div class="border my-2 p-1">
//             <h1>${book.title}</h1>
             // <button onclick="handleDeleteBookmarks('${book.id}')" class="btn btn-xs">Delete</button>
//         </div>
//         `
//     })
// }

// const handleDeleteBookmarks = (bookmarkId) =>{
//   const filteredBookmarks = bookmark.filter(book => book.id !== bookmarkId)
//   bookmark = filteredBookmarks;
//   displayBookmarks(bookmark)
// }

// const handleViewDetails = (e) =>{
//      const id = e.target.parentNode.id;
//      fetch(`https://news-api-fs.vercel.app/api/news/${id}`)
//      .then(res => res.json())
//      .then(data => {
//         showNewsDetails(data.article);
//      })
    
// }

// const showNewsDetails = (article)=>{
//     modalNewsDetails.showModal()
//     modalContainer.innerHTML = `
//     <h1>${article.title}</h1>
//     `
// }











const categoryContainer = document.getElementById('category-container');
const treeCardContainer = document.getElementById('tree-card-container');
const cartContainer = document.getElementById('cart-container');
const totalPrice = document.getElementById('total-price');
const modalContainer = document.getElementById('modal-container');
const modalDetails = document.getElementById('modal-details')

let cart = [];

const LoadCategory = () => {
    fetch('https://openapi.programming-hero.com/api/categories')
    .then(res => res.json())
    .then(data =>{
        const categories = data.categories;
        displayCategory(categories)
    })
    .catch(err => {
        console.log(err);
    })
}

const displayCategory = (categories) => {
    categories.forEach(cat =>{
        categoryContainer.innerHTML += `<li id="${cat.id}" class="btn bg-[#f0fdf4] border-[#f0fdf4] w-full md:justify-start rounded-sm hover:border-[#15803D] hover:border-4 hover:text-lg">${cat.category_name}</li>`
    })
    categoryContainer.addEventListener('click', (e) =>{
        const allLi = document.querySelectorAll('li')

        allLi.forEach(li =>{
            li.classList.remove('bg-green-700','text-white')
        })
        // console.log(e.target)
        if(e.target.localName === 'li'){
            displaySpinner()
            e.target.classList.add('bg-green-700','text-white')
            loadTreeByCategory(e.target.id)
        }
      

    })
}

const loadTreeByCategory = (categoryId) =>{
    fetch(`https://openapi.programming-hero.com/api/category/${categoryId}`)
    .then(res => res.json())
    .then(data =>{
        displayTreeByCategory(data.plants)
    })
}
const displayTreeByCategory = (trees) => {
    // console.log(categories)
    treeCardContainer.innerHTML = '';
    trees.forEach(tree => {
        treeCardContainer.innerHTML += `
        <div id="${tree.id}" class="card bg-base-100 shadow-sm">
                <figure class="p-3">
                  <img class="rounded-md max-h-[450px] w-full"
                     src="${tree.image}" />
                </figure>
                <div class="card-body">
                  <h2 onclick="handleViewDetails('${tree.id}')" class="card-title font-bold cursor-pointer">${tree.name}</h2>
                  <p>${tree.description}</p>
                  <div class="flex items-center">
                    <a href="" class="btn rounded-full bg-[#DCFCE7] text-[#15803D] text-lg">${tree.category}</a>
                    <p class="text-right font-bold text-lg"><i class="fa-solid fa-bangladeshi-taka-sign"></i>${tree.price}</p>
                  </div>
                  <div class="card mt-3">
                    <button class="btn bg-[#15803D] rounded-full text-white border-none">Add to Cart</button>
                  </div>
                </div>
              </div>
        `
    })
}

const loadAllTree = () => {
    fetch('https://openapi.programming-hero.com/api/plants')
    .then(res => res.json())
    .then(data => {
        displayAllTree(data.plants)
    })
}

const displayAllTree = (allTrees) => {
    displayTreeByCategory(allTrees)
}

treeCardContainer.addEventListener('click', (e) =>{
    
    if(e.target.innerText === 'Add to Cart'){
       handleCart(e)
    }
      
})

const handleCart = (e) =>{
    console.log('add to cart clicked')
        const name = e.target.parentNode.parentNode.children[0].innerText;
        const price = e.target.parentNode.parentNode.children[2].children[1].innerText;
        const id = e.target.parentNode.parentNode.parentNode.id;
        

        cart.push({
            name: name,
            price: price,
            id: id
        })
        displayCart(cart)
}

const displayCart = (cart) =>{
    cartContainer.innerHTML = '';
    totalPrice.innerText = '0';
    cart.forEach(ca =>{
        cartContainer.innerHTML += `
         <div class="bg-[#f0fdf4] p-3 rounded-lg m-3 flex justify-between items-center">
                <div>
                <h2 class="text-lg">${ca.name}</h2>
                <p class="text-gray-400 font-medium text-lg"><i class="fa-solid fa-bangladeshi-taka-sign"></i>${ca.price} <i class="fa-solid fa-xmark text-sm"></i> 1</p>
                </div>
                <span onclick="handleDeleteCart('${ca.id}')" id=""><i class="fa-solid fa-xmark text-gray-400 cursor-pointer"></i></span>
              </div>
        `
        totalPrice.innerText = Number(totalPrice.innerText) + Number(ca.price);
    })

    
}

const handleDeleteCart = (cartId) =>{
    
    const filteredCart = cart.filter(ca => ca.id !== cartId)
    cart = filteredCart;
    displayCart(cart)
}

const handleViewDetails = (id) =>{  
   fetch(`https://openapi.programming-hero.com/api/plant/${id}`) 
   .then(res => res.json())
   .then(data =>{
    showDetails(data.plants)
    
   })
}
const showDetails = (plant) =>{

    modalContainer.showModal()

    modalDetails.innerHTML = `
    <div id="${plant.id}" class="card bg-base-100 shadow-sm">
                <figure class="p-3">
                  <img class="rounded-md max-h-[450px] w-full"
                     src="${plant.image}" />
                </figure>
                <div class="card-body">
                  <h2 class="card-title font-bold">${plant.name}</h2>
                  <p>${plant.description}</p>
                  <div class="flex items-center">
                    <a href="" class="btn rounded-full bg-[#DCFCE7] text-[#15803D] text-lg">${plant.category}</a>
                    <p class="text-right font-bold text-lg"><i class="fa-solid fa-bangladeshi-taka-sign"></i>${plant.price}</p>
                  </div>
                  <div class="card mt-3">
                    <button class="btn bg-[#15803D] rounded-full text-white border-none">Add to Cart</button>
                  </div>
                </div>
              </div>
    `
}


const displaySpinner = () =>{
    treeCardContainer.innerHTML = `
    <div class=" text-[#15803D] text-2xl font-semibold flex justify-center gap-1 col-span-3">
        <h2>Loading</h2> 
        <span class="loading loading-dots loading-xl"></span>
    </div>
    `
}


loadAllTree()
LoadCategory()