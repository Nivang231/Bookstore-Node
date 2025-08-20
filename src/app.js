const express = require('express');

const app = express();

require("dotenv").config();
const{PORT} = process.env;
   
// const PORT = 3000

app.set('view engine', 'ejs');
app.set('views', './src/views')
app.use(express.static('./assets'));

let footerData = [
{heading:'Quick Links', Links:["Home", "About", "Services", "Books"]},
{heading:'Quick Links', Links:["Home", "About", "Services", "Books"]},
{heading:'Quick Links', Links:["Home", "About", "Services", "Books"]},
{heading:'Quick Links', Links:["Home", "About", "Services", "Books"]}


];
app.get('/', function(req, res){
res.render('home' ,{title: 'Home',footerData})
});

app.get('/about', function(req, res){
res.render('about' ,{title: 'About',footerData})
});

app.get('/contact', function(req, res){
res.render('contact' ,{title: 'Contact Us',footerData})
});

app.get('/books', function(req, res){

   let book = [
    {
        name:'The midnight Library',
        author:'by Matt Haug',
        rate:'⭐⭐⭐⭐⭐ 4.8(2,431 views)',
        price:'$24.99',
        mktprice:'$29.99',
        btn1:'Add to cart',
        btn2:'Preview',
        image:'1.jpg'
    },
    {
        name:'The midnight Library',
        author:'by Matt Haug',
        rate:'⭐⭐⭐⭐⭐ 4.8(2,431 views)',
        price:'$24.99',
        mktprice:'$29.99',
        btn1:'Add to cart',
        btn2:'Preview',
        image:'2.jpg'
    },
    {
        name:'The midnight Library',
        author:'by Matt Haug',
        rate:'⭐⭐⭐⭐⭐ 4.8(2,431 views)',
        price:'$24.99',
        mktprice:'$29.99',
        btn1:'Add to cart',
        btn2:'Preview',
        image:'3.jpg'
    },
    {
        name:'The midnight Library',
        author:'by Matt Haug',
        rate:'⭐⭐⭐⭐⭐ 4.8(2,431 views)',
        price:'$24.99',
        mktprice:'$29.99',
        btn1:'Add to cart',
        btn2:'Preview',
        image:'4.jpg'
    },
    {
        name:'The midnight Library',
        author:'by Matt Haug',
        rate:'⭐⭐⭐⭐⭐ 4.8(2,431 views)',
        price:'$24.99',
        mktprice:'$29.99',
        btn1:'Add to cart',
        btn2:'Preview',
        image:'5.jpg'
    },
    {
        name:'The midnight Library',
        author:'by Matt Haug',
        rate:'⭐⭐⭐⭐⭐ 4.8(2,431 views)',
        price:'$24.99',
        mktprice:'$29.99',
        btn1:'Add to cart',
        btn2:'Preview',
        image:'6.jpg'
    },
    {
        name:'The midnight Library',
        author:'by Matt Haug',
        rate:'⭐⭐⭐⭐⭐ 4.8(2,431 views)',
        price:'$24.99',
        mktprice:'$29.99',
        btn1:'Add to cart',
        btn2:'Preview',
        image:'7.jpg'
    },
    {
        name:'The midnight Library',
        author:'by Matt Haug',
        rate:'⭐⭐⭐⭐⭐ 4.8(2,431 views)',
        price:'$24.99',
        mktprice:'$29.99',
        btn1:'Add to cart',
        btn2:'Preview',
        image:'8.jpg'
    },
    {
        name:'The midnight Library',
        author:'by Matt Haug',
        rate:'⭐⭐⭐⭐⭐ 4.8(2,431 views)',
        price:'$24.99',
        mktprice:'$29.99',
        btn1:'Add to cart',
        btn2:'Preview',
        image:'9.jpg'
    },
    {
        name:'The midnight Library',
        author:'by Matt Haug',
        rate:'⭐⭐⭐⭐⭐ 4.8(2,431 views)',
        price:'$24.99',
        mktprice:'$29.99',
        btn1:'Add to cart',
        btn2:'Preview',
        image:'10.jpg'
    },
     {
        name:'The midnight Library',
        author:'by Matt Haug',
        rate:'⭐⭐⭐⭐⭐ 4.8(2,431 views)',
        price:'$24.99',
        mktprice:'$29.99',
        btn1:'Add to cart',
        btn2:'Preview',
        image:'11.jpg'
    },
     {
        name:'The midnight Library',
        author:'by Matt Haug',
        rate:'⭐⭐⭐⭐⭐ 4.8(2,431 views)',
        price:'$24.99',
        mktprice:'$29.99',
        btn1:'Add to cart',
        btn2:'Preview',
        image:'12.jpg'
    }
   ]

res.render('books',{title: 'Book List',footerData, book});
});

app.get('/books/:id',function(req, res){
    res.render('book-detail', {title: book.title},footerData);
});

app.get('/footer', function(req, res){
 


    console.log(footerData,"footer")
    res.render('./globals/footer',{footerData})
})


app.listen(PORT,function(){
    console.log('Server running on http://localhost:'+PORT);
});

