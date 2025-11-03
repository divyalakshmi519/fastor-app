# Fastor App

A simple and elegant React-based restaurant discovery application where users can log in using their mobile number, verify OTP, and explore nearby restaurants.  
It also features detailed restaurant pages with an interactive image canvas where users can reposition the Fastor logo and share or download the customized image.


## Features

- Login and OTP verification (mocked for demo)
- Restaurant list with name, address, and ratings
- Restaurant details page with draggable Fastor logo
- Session persistence using `localStorage`
- Image share/download support using Web Share API
- Responsive and modern UI with smooth layout


## Tech Stack

- React.js – Component-based UI  
- React Router DOM – For navigation and protected routes  
- CSS3 – For styling and layout  
- LocalStorage – For login persistence  
- Mock API – For simulated restaurant data  


## ⚙️ Installation and Setup

To run this project locally, follow these steps:

```bash
# Clone the repository
git clone https://github.com/divyalakshmi519/fastor-app.git

# Navigate to the project folder
cd fastor-app

# Install dependencies
npm install

# Start the development server
npm start

Your app will be available at: http://localhost:3000

```
**Login Flow**

- Enter your 10-digit mobile number on the login page.  
- On the OTP screen, use the mock OTP: `123456`.  
- After verification, you’ll be redirected to the **Restaurant List**.  
- Click on any restaurant card to view its details.  
- Drag the **Fastor logo** over the restaurant image to share or download it.  

**Project Routes**

| Route | Description |
|-------|--------------|
| `/login` | Login with mobile number |
| `/otp` | Enter mock OTP (`123456`) |
| `/list` | View list of nearby restaurants |
| `/detail/:id` | View detailed restaurant info with draggable logo |


**Mock Data**

Restaurant data is loaded from **`mockData.js`** and includes:  
- Restaurant Name  
- Address  
- Rating  
- Image URL  

**Highlights**

- Lightweight, fast, and beginner-friendly React setup  
- Protected routes with persistent authentication  
- Clean and responsive UI inspired by food delivery apps  
- Easy to customize and extend for learning or production use

**Live App:** [https://6908c88c462edb59087b6788--fastor-app.netlify.app/](https://6908c88c462edb59087b6788--fastor-app.netlify.app/)

**Author:** Beeraka Satya Venkata Divya Lakshmi

