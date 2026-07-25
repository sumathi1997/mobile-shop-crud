"use client"
import axios from 'axios';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useState, useEffect } from 'react';

const Mobileshoplist = () => {

  const [mobileshops, setMobileshops] = useState([]);

  const getdata = () => {
    axios.get("http://localhost:3001/Mobileshops")
      .then((response) => {
        setMobileshops(response.data);
      })
      .catch((error) => {
        console.log(error);
        alert("Something went wrong");
      });
  };

  useEffect(() => {
    getdata();
  }, []);

  const router = useRouter();

  const goToDetails = (id) => {
    router.push("/mobileshopdetails/" + id);
  };

  return (
    <div className="container mt-3">

      <Link href="/mobileshopcreate" className="btn btn-success">
        Add New +
      </Link>

      <h2 className="mt-3">All Mobile Shops</h2>

      <table className="table table-bordered table-hover mt-3">

        <thead>
          <tr>
            <th>BRAND</th>
            <th>MODEL</th>
            <th>RAM</th>
            <th>STORAGE</th>
            <th>PRICE</th>
            <th>ACTION</th>
          </tr>
        </thead>

        <tbody>

          {
            mobileshops &&
            mobileshops.map((mobileshop) => (

              <tr key={mobileshop.id}>

                <td>{mobileshop.brand}</td>
                <td>{mobileshop.model}</td>
                <td>{mobileshop.ram}</td>
                <td>{mobileshop.storage}</td>
                <td>₹ {mobileshop.price}</td>

                <td>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => { goToDetails(mobileshop.id) }}
                  >
                    View
                  </button>
                </td>

              </tr>

            ))
          }

        </tbody>

      </table>

    </div>
  );
}

export default Mobileshoplist;