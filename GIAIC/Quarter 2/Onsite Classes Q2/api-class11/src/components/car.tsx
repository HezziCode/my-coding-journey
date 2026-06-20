interface data {
    car: string;
    model: number;
    price: number;
    Carcolor: string;
    color: string;
  }
  
  const Car: data[] = [
    {
      car: "Bugatti",
      model: 2019,
      Carcolor: "silver",
      price: 11000000,
      color: "text-2xl font-semibold",
    },
    {
      car: "Ferrari",
      model: 2023,
      price: 22000000,
      Carcolor: "red",
      color: "text-2xl font-semibold",
    },
    {
      car: "Range Rover",
      model: 2017,
      price: 130000000,
      Carcolor: "black",
      color: "text-2xl font-semibold text-green",
    },
    {
      car: "Range Rover",
      model: 2017,
      price: 130000000,
      Carcolor: "black",
      color: "text-2xl font-semibold text-green",
    },
    {
      car: "Range Rover",
      model: 2017,
      price: 130000000,
      Carcolor: "black",
      color: "text-2xl font-semibold text-green",
    },
    {
      car: "Range Rover",
      model: 2017,
      price: 130000000,
      Carcolor: "black",
      color: "text-2xl font-semibold text-green",
    },
    {
      car: "Range Rover",
      model: 2017,
      price: 130000000,
      Carcolor: "black",
      color: "text-2xl font-semibold text-green",
    },
    {
      car: "Range Rover",
      model: 2017,
      price: 130000000,
      Carcolor: "black",
      color: "text-2xl font-semibold text-green",
    },
    {
      car: "Range Rover",
      model: 2017,
      price: 130000000,
      Carcolor: "black",
      color: "text-2xl font-semibold text-green",
    },
    {
      car: "Range Rover",
      model: 2017,
      price: 130000000,
      Carcolor: "black",
      color: "text-2xl font-semibold text-green",
    },
    {
      car: "Range Rover",
      model: 2017,
      price: 130000000,
      Carcolor: "black",
      color: "text-2xl font-semibold text-green",
    },
    {
      car: "Range Rover",
      model: 2017,
      price: 130000000,
      Carcolor: "black",
      color: "text-2xl font-semibold text-green",
    },
    {
      car: "Range Rover",
      model: 2017,
      price: 130000000,
      Carcolor: "black",
      color: "text-2xl font-semibold text-green",
    },
    {
      car: "Range Rover",
      model: 2017,
      price: 130000000,
      Carcolor: "black",
      color: "text-2xl font-semibold text-green",
    },
    {
      car: "Range Rover",
      model: 2017,
      price: 130000000,
      Carcolor: "black",
      color: "text-2xl font-semibold text-green",
    },
    {
      car: "Range Rover",
      model: 2017,
      price: 130000000,
      Carcolor: "black",
      color: "text-2xl font-semibold text-green",
    },
    {
      car: "Range Rover",
      model: 2017,
      price: 130000000,
      Carcolor: "black",
      color: "text-2xl font-semibold text-green",
    },
    {
      car: "Range Rover",
      model: 2017,
      price: 130000000,
      Carcolor: "black",
      color: "text-2xl font-semibold text-green",
    },
    {
      car: "Range Rover",
      model: 2017,
      price: 130000000,
      Carcolor: "black",
      color: "text-2xl font-semibold text-green",
    },
    {
      car: "Range Rover",
      model: 2017,
      price: 130000000,
      Carcolor: "black",
      color: "text-2xl font-semibold text-green",
    },
    {
      car: "Range Rover",
      model: 2017,
      price: 130000000,
      Carcolor: "black",
      color: "text-2xl font-semibold text-green",
    },
    {
      car: "Range Rover",
      model: 2017,
      price: 130000000,
      Carcolor: "black",
      color: "text-2xl font-semibold text-green",
    },
    {
      car: "Range Rover",
      model: 2017,
      price: 130000000,
      Carcolor: "black",
      color: "text-2xl font-semibold text-green",
    },
    {
      car: "Range Rover",
      model: 2017,
      price: 130000000,
      Carcolor: "black",
      color: "text-2xl font-semibold text-green",
    },
    {
      car: "Range Rover",
      model: 2017,
      price: 130000000,
      Carcolor: "black",
      color: "text-2xl font-semibold text-green",
    },
    {
      car: "Range Rover",
      model: 2017,
      price: 130000000,
      Carcolor: "black",
      color: "text-2xl font-semibold text-green",
    },
    {
      car: "Range Rover",
      model: 2017,
      price: 130000000,
      Carcolor: "black",
      color: "text-2xl font-semibold text-green",
    },
    {
      car: "Range Rover",
      model: 2017,
      price: 130000000,
      Carcolor: "black",
      color: "text-2xl font-semibold text-green",
    },
    {
      car: "Range Rover",
      model: 2017,
      price: 130000000,
      Carcolor: "black",
      color: "text-2xl font-semibold text-green",
    },
    {
      car: "Range Rover",
      model: 2017,
      price: 130000000,
      Carcolor: "black",
      color: "text-2xl font-semibold text-green",
    },
  ];
  
  export default function Home() {
    return (
      <main className="min-h-screen bg-gray-100 p-5">
        <div className="text-center">
          <h1 className="bg-blue-500 text-white text-4xl font-bold py-4 mb-6 rounded-lg shadow-md">
            Cars Data
          </h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Car.map((data) => {
              return (
                <div
                  key={data.price}
                  className="bg-white p-4 rounded-lg shadow-lg border border-gray-300"
                >
                  <h2 className={`${data.color}`}>
                    {data.car} - {data.Carcolor}
                  </h2>
                  <p className="text-gray-600">Model: {data.model}</p>
                  <p className="text-gray-600">
                    Price: {data.price.toLocaleString()} PKR
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    );
  }
  