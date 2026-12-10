# MotoGO React 2.1

A beginner-friendly React + Vite bike-rental project. Every main page has a separate JSX file.

## Run the project

1. Extract the ZIP.
2. Open the `MotoGO-React-2.1` folder in VS Code.
3. Open the terminal in that folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the localhost URL shown in the terminal.

## JSX files

- `src/pages/Home.jsx`
- `src/pages/Bikes.jsx`
- `src/pages/Booking.jsx`
- `src/pages/About.jsx`
- `src/pages/Contact.jsx`
- `src/pages/Login.jsx`
- `src/pages/MyBookings.jsx`
- `src/pages/Payment.jsx` (demo-only payment selection)
- `src/pages/PaymentSuccess.jsx` (demo receipt and confirmation)
- `src/components/Navbar.jsx`
- `src/components/Footer.jsx`
- `src/components/BikeCard.jsx`
- `src/App.jsx` (React Router setup)
- `src/main.jsx` (entry point)

## Add your images

Put your own images inside `public/Images/`. See `public/Images/README.txt` for suggested filenames. The existing bike cards currently use sample SVG illustrations in `public/bikes/`; change the image paths in `src/data.js` to use your own files when ready.

## Included React concepts

- `useState` for menu, forms, filters and user state
- `useEffect` for loading data and syncing local storage
- `useRef` in the form interaction where needed
- Array `map()` for cards and lists
- Promise-based demo loading for bike data
- LocalStorage for demo login and bookings
- React Router for separate pages

Login is a frontend demonstration only, not secure production authentication.


## Demo payment flow

1. Open Bikes and choose a bike, or open Booking.
2. Enter the booking details and continue to payment.
3. Select UPI Demo, Card Demo, or Cash on Pickup.
4. Press the demo payment button to save a confirmed booking and show a receipt.

This is a frontend-only demonstration. It does not connect to a bank, UPI app, card network, or payment gateway, and it does not collect card or UPI credentials. Booking and demo payment records are stored in this browser's LocalStorage.
