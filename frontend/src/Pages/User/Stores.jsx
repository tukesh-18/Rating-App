import React from 'react';

const Stores = () => {
  // Sample store data - you can replace this with actual data or props
  const stores = [
    {
      id: 1,
      name: "Tech World",
      email: "contact@techworld.com",
      averageRating: 4.5
    },
    {
      id: 2,
      name: "Fashion Hub",
      email: "info@fashionhub.com",
      averageRating: 4.2
    },
    {
      id: 3,
      name: "Book Corner",
      email: "hello@bookcorner.com",
      averageRating: 4.8
    },
    {
      id: 4,
      name: "Home Essentials",
      email: "support@homeessentials.com",
      averageRating: 4.1
    },
    {
      id: 5,
      name: "Sports Zone",
      email: "sales@sportszone.com",
      averageRating: 4.6
    }
  ];

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Stores Available</h1>
      
      <div className="overflow-x-auto bg-white rounded-lg shadow-md">
        <table className="w-full table-auto">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Store Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Email Address
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Average Rating
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {stores.map((store) => (
              <tr key={store.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {store.id}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {store.name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {store.email}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  <div className="flex items-center">
                    <span className="mr-1">{store.averageRating}</span>
                    <span className="text-yellow-400">★</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Stores;