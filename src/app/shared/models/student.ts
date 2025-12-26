export interface Istd{
    fname: string
    lname: string
    email: string
    contact: number
    stdId: string
}

export interface Istudent{
    id: string;
    name: string;
    age: number;
    email: string;
    contact: number;
    course: string;
    isActive: boolean;
}

export interface Iemployees{
    empId: string;
    name: string
    department: string
    designation: string
    salary: number
}

export interface Iproducts{
    productId: string;
    name: string;
    category: string;
    price: number;
    inStock: boolean;
}

export interface Imovies{
    movieId: string;
    title: string;
    genre: string;
    rating: number;
    releaseYear: number;
}

export interface Iorders{
    orderId: string;
    customerName: string;
    totalAmount: number;
    status: string;
    paymentMode: string;
}
