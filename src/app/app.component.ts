import { Component } from '@angular/core';
import { Iemployees, Imovies, Iorders, Iproducts, Istd, Istudent } from './shared/models/student';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'I Love Angular';
  skills : Array<string> = ["HTML", "CSS", "JS", "TS", "Angular"];
  title1 = 'languages';
  languages: Array<string> = ["English", "Hindi", "Marathi", "Tamil", "Telugu"];
  title2 = 'frameworks'
  frameworks: Array<string> = ["Angular", "React", "Vue", "Svelte", "Next.js"];
  title3 = 'databases';
  databases: Array<string> = ["MySQL", "MongoDB", "PostgreSQL", "SQLite", "Oracle"];
  title4 = 'tools';
  tools: Array<string> = ["VS Code", "Git", "GitHub", "Postman", "Docker"];
  title5 = 'hobbies';
  hobbies: Array<string> = ["Coding", "Music", "Traveling", "Reading", "Gaming"];

  stdArr: Array<Istd> = [
  {
    fname: "Rahul",
    lname: "Patil",
    email: "rahul.patil@gmail.com",
    contact: 9876543210,
    stdId: "STD001"
  },
  {
    fname: "Sneha",
    lname: "Shinde",
    email: "sneha.shinde@gmail.com",
    contact: 9123456789,
    stdId: "STD002"
  },
  {
    fname: "Amit",
    lname: "Deshmukh",
    email: "amit.d@gmail.com",
    contact: 9988776655,
    stdId: "STD003"
  },
  {
    fname: "Pooja",
    lname: "Kulkarni",
    email: "pooja.k@gmail.com",
    contact: 9090909090,
    stdId: "STD004"
  },
  {
    fname: "Vikas",
    lname: "Jadhav",
    email: "vikas.j@gmail.com",
    contact: 9012345678,
    stdId: "STD005"
  }
];

students: Array<Istudent> = [
  {
    id: "STD01",
    name: "Rahul Patil",
    age: 21,
    email: "rahul@gmail.com",
    contact: 9876543210,
    course: "Angular",
    isActive: true
  },
  {
    id: "STD02",
    name: "Sneha Shinde",
    age: 22,
    email: "sneha@gmail.com",
    contact: 9123456789,
    course: "React",
    isActive: true
  },
  {
    id: "STD03",
    name: "Ram Raje",
    age: 21,
    email: "ram@gmail.com",
    contact: 9876543210,
    course: "Angular",
    isActive: true
  },
  {
    id: "STD04",
    name: "Sam Sanap",
    age: 22,
    email: "sam@gmail.com",
    contact: 9123456789,
    course: "React",
    isActive: true
  }
];

employees: Array<Iemployees> = [
  {
    empId: "EMP01",
    name: "Amit Sharma",
    department: "IT",
    designation: "Frontend Developer",
    salary: 45000
  },
  {
    empId: "EMP02",
    name: "Neha Verma",
    department: "HR",
    designation: "HR Executive",
    salary: 38000
  },
  {
    empId: "EMP03",
    name: "Rohit Mehta",
    department: "Finance",
    designation: "Accountant",
    salary: 42000
  },
  {
    empId: "EMP04",
    name: "Pooja Nair",
    department: "Marketing",
    designation: "Marketing Manager",
    salary: 50000
  },
  {
    empId: "EMP05",
    name: "Kunal Singh",
    department: "Sales",
    designation: "Sales Executive",
    salary: 36000
  }
];

products: Array<Iproducts>= [
  {
    productId: "P01",
    name: "Laptop",
    category: "Electronics",
    price: 55000,
    inStock: true
  },
  {
    productId: "P02",
    name: "Mobile",
    category: "Electronics",
    price: 18000,
    inStock: false
  },
  {
    productId: "P03",
    name: "Headphones",
    category: "Accessories",
    price: 2500,
    inStock: true
  }
];

movies: Array<Imovies> = [
  {
    movieId: "M01",
    title: "Inception",
    genre: "Sci-Fi",
    rating: 8.8,
    releaseYear: 2010
  },
  {
    movieId: "M02",
    title: "KGF",
    genre: "Action",
    rating: 8.2,
    releaseYear: 2022
  },
  {
    movieId: "M03",
    title: "3 Idiots",
    genre: "Drama",
    rating: 8.4,
    releaseYear: 2009
  }
];

orders: Array<Iorders> = [
  {
    orderId: "O1001",
    customerName: "Rahul",
    totalAmount: 1200,
    status: "Delivered",
    paymentMode: "UPI"
  },
  {
    orderId: "O1002",
    customerName: "Sneha",
    totalAmount: 3400,
    status: "Pending",
    paymentMode: "Card"
  },
  {
    orderId: "O1003",
    customerName: "Amit",
    totalAmount: 799,
    status: "Cancelled",
    paymentMode: "COD"
  }
]
}



