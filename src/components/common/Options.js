import { IoAirplaneSharp } from "react-icons/io5";
import { FaRegThumbsUp } from "react-icons/fa";

import qatarLogo from "../../assets/images/logo3.png"
import ethihadLogo from "../../assets/images/logo.png"
import airIndiaLogo from "../../assets/images/logo4.png"
import emiratesLogo from "../../assets/images/logo2.png"


export const sortOptions = [
  {
    id: 1,
    title: "Cheapest",
    price: "130.000",
    icon: IoAirplaneSharp,
    rounded: "rounded-l-full",
    textColor: "text-white",
    bgColor: "bg-button",
  },
  {
    id: 2,
    title: "Fastest",
    price: "200.000",
    icon: IoAirplaneSharp,
    bgColor: "bg-gray-200",
    textColor: "text-black",
    rounded: "",
  },
  {
    id: 3,
    title: "Best Value",
    price: "135.000",
    icon: FaRegThumbsUp,
    rounded: "rounded-r-full",
    textColor: "text-black",
    bgColor: "bg-gray-200",
  },
];


export const  flightsOptions = [
  {
    id: 1,
    FlightName: "Etihad Airways",
    code: "EY852",
    cls: "Economy",
    depDate: "Thu Jun 25 '2023",
    depTime: "05:45",
    depCity: "COK",
    arrTime: "09:20",
    arrCity: "DXB",
    stopCode: "CAI",
    duration: "6 H: 0 M",
    durationCoutner: 360,
    retDate: "Tue Jul 15 '2023",
    retDepTime: "05:45",
    retDepCity: "DXB",
    retArrTime: "09:20",
    retArrCity: "COK",
    retStopCode: "CAI",
    retDuration: "6 H: 0 M",
    oldPrice: "88.000",
    price: "80.000",
    badge: "+10 more at same price",
    logo: ethihadLogo,
  },
  {
    id: 2,
    FlightName: "Emirates",
    code: "EK531",
    cls: "Economy",
    depDate: "Thu Jun 25 '2023",
    depTime: "08:10",
    depCity: "COK",
    arrTime: "11:45",
    arrCity: "DXB",
    stopCode: "Direct",
    duration: "4 H: 5 M",
    durationCoutner: 245,
    retDate: "Tue Jul 15 '2023",
    retDepTime: "13:30",
    retDepCity: "DXB",
    retArrTime: "19:00",
    retArrCity: "COK",
    retStopCode: "Direct",
    retDuration: "4 H: 30 M",
    oldPrice: "95.000",
    price: "87.500",
    badge: null,
    logo: emiratesLogo,
  },
  {
    id: 3,
    FlightName: "Qatar Airways",
    code: "QR517",
    cls: "Economy",
    depDate: "Thu Jun 25 '2023",
    depTime: "03:20",
    depCity: "COK",
    arrTime: "10:15",
    arrCity: "DXB",
    stopCode: "DOH",
    duration: "5 H: 55 M",
    durationCoutner: 355,
    retDate: "Tue Jul 15 '2023",
    retDepTime: "07:40",
    retDepCity: "DXB",
    retArrTime: "14:20",
    retArrCity: "COK",
    retStopCode: "DOH",
    retDuration: "6 H: 10 M",
    oldPrice: "90.000",
    price: "82.000",
    badge: "+8 more at same price",
    logo: qatarLogo,
  },
  {
    id: 4,
    FlightName: "Air India",
    code: "AI933",
    cls: "Economy",
    depDate: "Thu Jun 25 '2023",
    depTime: "10:15",
    depCity: "COK",
    arrTime: "16:50",
    arrCity: "DXB",
    stopCode: "BOM",
    duration: "6 H: 35 M",
    durationCoutner: 395,
    retDate: "Tue Jul 15 '2023",
    retDepTime: "18:00",
    retDepCity: "DXB",
    retArrTime: "02:10",
    retArrCity: "COK",
    retStopCode: "BOM",
    retDuration: "7 H: 10 M",
    oldPrice: "86.000",
    price: "79.500",
    badge: "+5 more at same price",
    logo: airIndiaLogo,
  },
];


export const sortDropdownOptions=[
    {
        lable:"Price (low to high) ",
        value:"price",
        type:"asc"
    },
    {
        lable:"Price (high to low) ",
        value:"price",
        type:"desc"
    },
    {
        lable:"Duration(short to long)",
        value:"duration",
        type:"asc"
    },
    {
        lable:"Duration(long to short)",
        value:"duration",
        type:"desc"
    },
    {
        lable:"Departure Time(early to late)",
        value:"depTime",
        type:"asc"
    },
    {
        lable:"Departure Time(late to early)",
        value:"depTime",
        type:"desc"
    }
]

export const filterOptions=[{
  lable:"Etihad Airways",
  value:"Etihad Airways",
},
{
  lable:"Emirates",
  value:"Emirates", },
{
  lable:"Qatar Airways",
  value:"Qatar Airways",
},
{
  lable:"Air India",
  value:"Air India",
}
]