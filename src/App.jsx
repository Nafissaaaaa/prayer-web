import { useState ,useEffect } from "react"
import Prayer from "./components/Prayer"


function App() {
  const [prayerTimes, setPrayerTimes] = useState({});
  const [dateTime, setDateTime] = useState();
  const [city, setCity] = useState('Tiaret');

 
  const cities =[
    {name:'تيارت', value:'Tiaret'},
    {name:'وهران', value:'Oran'},
    {name:'الجزائر', value:'Alger'},
    {name:'عنابة', value:'Annaba'},
    {name:'سطيف', value:'Setif'},
    {name:'بجاية', value:'Bejaia'},
    {name:'تيسمسيلت', value:'Tissemsilt'},
    {name:'الجلفة', value:'Djelfa'},
    {name:'تندوف', value:'Tindouf'},
    {name:'عين تموشنت', value:'Ain Temouchent'},
    
  ]

  useEffect(() => {
    const fetchPrayerTimes = async () => {
      try {
        const response = await fetch(`https://api.aladhan.com/v1/timingsByCity/03-09-2024?city=Algeria&country=${city}`);
        const data_Prayer = await response.json();
        setPrayerTimes(data_Prayer.data.timings);
        setDateTime(data_Prayer.data.date.gregorian.date);

      } catch (error) {   
        console.error('Error fetching prayer times:', error);
      }

    };
    fetchPrayerTimes();
  },
    [city]
 )

const formatTimes =(time)=>{
  if(!time) {
    return "00:00";
  }

  let [hours, minutes] = time.split(':');
  const perd =hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12;
  return `${hours}:${minutes} ${perd}`;
}

  return (
    <section>
      <div className="container">
        <div className="top_section">
          <div className="city">
            <h3>المدينة</h3>
            <select name="" id="" onChange={(e) => setCity(e.target.value)}>  
             {cities.map((city_Obj) => (
              <option value={city_Obj.value} key={city_Obj.value}>
                {city_Obj.name}
              </option>
             ))}
            </select>
          </div>
          <div className="date">
            <h3>التاريخ</h3>
            <h4>{dateTime}</h4>
          </div>
        </div>
        <Prayer name="الفجر" time={ formatTimes(prayerTimes.Fajr)} />
        <Prayer name="الظهر" time={formatTimes(prayerTimes.Dhuhr)} />
        <Prayer name="العصر" time={formatTimes(prayerTimes.Asr)} />
        <Prayer name="المغرب" time={formatTimes(prayerTimes.Maghrib)} />
        <Prayer name="العشاء" time={formatTimes(prayerTimes.Isha)} />
      </div>
    </section>
  )
}

export default App
