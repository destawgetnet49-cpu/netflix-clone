import requests from "../../../utils/Requests"

import Row from "../Row/Row"


function RowList() {
  return (
   
           <>
      <Row
        title="NETFLIX ORGINALS"
        fetchUrl={requests.fetchNetflixOriginals}
        isLargeRow={true}
      />
      <Row
        title="Trending Now"
        fetchUrl={requests. fetchTrending}
      />
        <Row
        title="TOP RATED"
        fetchUrl={requests. fetchTopRated}
      />
        <Row
        title="ACTION MOVIES"
        fetchUrl={requests. fetchActionMovies}
      />
          <Row
        title="COMEDY MOVIES"
        fetchUrl={requests. fetchComedyMovies}
      />
          <Row
        title="HORROR MOVIES"
        fetchUrl={requests. fetchHorrorMovies}
      />
         <Row
        title="ROMANCE MOVIES"
        fetchUrl={requests. fetchRomanceMovies}
      />
         <Row
        title="DOCUMENTARIES"
        fetchUrl={requests. fetchDocumentaries}
      />
         <Row
        title="TV SHOW"
        fetchUrl={requests. fetchTvShow}
      /> 


      </>
  ) 
}

export default RowList;
