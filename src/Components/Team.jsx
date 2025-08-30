import React from "react";

const Team = () => {
  const users = [
    {
      name: "Naveen Nicshal",
      image: "https://prayasrehab.com/wp-content/uploads/2024/01/Dr-Naveen.jpg",
      position: "Psychologist (MA)",
    },
    {
      name: "Dr Anas Fasih",
      image: "https://prayasrehab.com/wp-content/uploads/2024/01/ashtha.jpeg",
      position: "Consultant Physician",
    },
    {
      name: "Aastha Ajeya",
      image: "https://prayasrehab.com/wp-content/uploads/2024/01/anas.jpeg",
      position: "Clinical Psychologist",
    },
  ];

  return (
    <>
      <div className="w-10/12 md:w-8/12 mx-auto font-serif">
        <div className="mt-16">
          <div className="">
            <p className="text-3xl font-bold text-gray-900 md:text-5xl text-center">
              Meet Our Professional
            </p>
            <p className="max-w-4xl text-base text-gray-700 md:text-xl"></p>
            <div></div>
          </div>
        </div>
        <div className="">
         
          <div className="grid grid-cols-1 gap-4 gap-y-6 border-b border-gray-300 py-12 pb-20 md:grid-cols-2 lg:grid-cols-3">
          {users.map((user) => (
            <div className="rounded-md border max-w-72" key={user.name}>
              <img
                src={user.image}
                alt={user.name}
                className="h-[300px] w-full rounded-lg object-cover "
              />
              <p className="mt-6 w-full px-2 text-xl  font-semibold text-gray-900">{user.name}</p>
              <p className="w-full px-2 pb-6 text-sm font-semibold text-gray-500">
                {user.position}
              </p>
            </div>
          ))}
        </div>
        </div>
      </div>
    </>
  );
};

export default Team;
