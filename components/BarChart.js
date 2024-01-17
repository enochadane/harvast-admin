import React,{ useState, useEffect, use } from 'react'

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
  } from 'chart.js';

  import { Bar } from 'react-chartjs-2';

  ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const BarChart =({monthsCount})=> {
   
    const [chartData, setChartData] = useState({
        datasets:[]
    })

    const [chartOptions, setChartOptions] = useState({});
    

    const getPrevious12Months = ()=>{
        
        const monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
        const newMonthLabels = [];
        const date = new Date();
        for(let i=0; i< 12; i++){
            newMonthLabels.push(monthNames[date.getMonth()] + ' ' + date.getFullYear());
            date.setMonth(date.getMonth() - 1);
        }
        return newMonthLabels.reverse();
        
    }

  

    useEffect(()=>{
        setChartData({
            labels: getPrevious12Months(), //['January', 'February', 'March', 'April', 'May', 'June', 'July','Aug','Sep','Oct','Nov','Dec']
            datasets: [
                {
                    label: 'Users By Month ',
                    data: monthsCount,
                    backgroundColor: 'rgb(53,162,235,0.4)',
                    borderColor: 'rgb(53,162,235)',
                    borderWidth: 1,
                },
                
            ]

        });
        // chart options
        setChartOptions({
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                },
                title:{
                    display:true,
                    text: `Users By Month From ${getPrevious12Months()[0]} to ${getPrevious12Months()[getPrevious12Months().length-1]}`,
                }
            },

        })
    },[monthsCount])

  return (
    <>
        <div className="w-full md:col-span-2 relative lg:h-[70vh] h-[50vh] m-auto p-4 border rounded-lg bg-white" >
            <Bar data={chartData} options={chartOptions} />
        </div>
    </>
  )
}

export default BarChart