import { useState } from "react";
import CandidateList from "./CandidateList";
import './App.css'

function App(){
  const candidates = ["Yash", "Piyush" , "Aman"];

  const [votes , setVotes] = useState<number[]>([0,0,0]);

  const handleVote = (index : number) => {
    const newVotes = [...votes];
    newVotes[index] +=1;
    setVotes(newVotes);
  };

  



  const maxVotes = Math.max(...votes);

  let winner = "No Votes yet";

  if (maxVotes> 0){
    const winnerIndex = votes.indexOf(maxVotes);
    winner = `${candidates[winnerIndex]} is leading with ${maxVotes} votes`;
  }

  const resetVote = () => {
    const resetVotes = [0,0,0];
    setVotes(resetVotes);
  }

  return (
    <>
      <div className="MainBody">

        <div className="Voting">
          <h1 className="heading"> Vote Counter</h1>
          <CandidateList
            candidates={candidates}
            votes={votes}
            onVote={handleVote}
          />
          
          <h2 className="winner">{winner}</h2>
        </div>
        <div className="Reset">
          <button onClick={resetVote}>
            Reset Vote count
          </button>
        </div>
      </div>
    </>
  );
}

export default App;