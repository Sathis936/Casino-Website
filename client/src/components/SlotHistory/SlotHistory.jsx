import React from "react";
 import "./livecasino.css";
 
 const LiveCasino = () => {
   return (
     <div className="livecasino-container">
       <h2 className="page-title">SLOTw HISTORY</h2>
 
       <div className="filter-section">
         <input type="date" className="date-picker" />
         <span>to</span>
         <input type="date" className="date-picker" />
         <button className="filter-btn">Search</button>
       </div>
 
       <div className="table-container">
         <table className="casino-table">
           <thead>
             <tr>
               <th>ROUND</th>
               <th>GAME</th>
               <th>PROVIDER</th>
               <th>STAKE</th>
               <th>BONUS USED</th>
               <th>PROFIT/LOSS</th>
               <th>MAIN PROFIT</th>
               <th>BONUS PROFIT</th>
               <th>RESULT</th>
               <th>DATE TIME</th>
             </tr>
           </thead>
           <tbody>
             <tr>
               <td colSpan="10" className="no-data">
                 <div className="no-data-icon">🎲</div>
                 <p>You don't have any casino bets</p>
               </td>
             </tr>
           </tbody>
         </table>
       </div>
     </div>
   );
 };
 
 export default LiveCasino; 