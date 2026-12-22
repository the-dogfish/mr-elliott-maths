

var albumCollections = {
  
"00001":{"CollectionName": "Fruits and Veggies","AlbumNumbers": "289,335,348", "Artists": ""},
}

var albumsById = {
"00001":{"Name": "Transum","Description":  "FREE mathematical activities, puzzles, problems, visual aids, investigations and lots more. Created by a retired British maths teacher, this personal website brings together a lifetime of ideas and resources to make teaching and learning mathematics fun. ","Image":  "transum.png","Link":  "https://www.transum.org/","GoodFor":  "Good for unique starters","Cost": "Free With Paid Add-on","Qualifications": "GCSE Maths"},
"00002":{"Name": "MadAsMaths","Description":  "In the 33 years of his involvement with mathematics, Trifon Madas produced, collected and accumulated a huge number of resources in many different forms. This website collates hundreds of practice questions across GCSE, A Level and Undergraduate mathamatics.","Image":  "madasmaths.png","Link":  "https://www.madasmaths.com/","GoodFor":  "Good for practice questions","Cost": "Free","Qualifications": "GCSE Maths, A Level Maths, Undergraduate"},
};




/*ADD PRODUCERS, BAND MEMBERS, ETC HERE (if you want them to show up as a search option)*/
var extraArtists = ["Jack Antonoff", "Max Martin","Mick Jones","Tom Petty","Ian McDonald"];

var recentSortBy = "";
var recentOnlyShow = "";
var recentOnlyShowBy = "";

var AlbumArray = Object.keys(albumsById).map(function(v) {
  return $.extend({ ID: v }, albumsById[v]);
});

display(AlbumArray);  /*Display All AlbumArray data */

/*THIS CONTROLS SORTING, I.E. SORT BY YEAR, OR SORT BY ARTIST (alphabetical)*/
function sorting(EmpData,SearchString='',SortBy='ID',dirSort){
  switch(SortBy){

    case 'ID'   : 
      EmpData.sort(function(a,b) {
        return a.ID.localeCompare(b.ID);  /*Sort By ID something is wrong with this?*/
      });
    break;

    case 'Name' :
      EmpData.sort(function(a,b) {
        var c = a.Name;
        var d = b.Name;

        if (a.Name.length > 4){
            if (a.Name[0].toUpperCase() == "T" && a.Name[1].toUpperCase() == "H" && a.Name[2].toUpperCase() == "E" && a.Name[3] == " "){
                c = "";

                for(i = 4; i < a.Name.length;i++){
                    c+= a.Name[i];
                }
            }
        }
        if (b.Name.length > 4){
            if (b.Name[0].toUpperCase() == "T" && b.Name[1].toUpperCase() == "H" && b.Name[2].toUpperCase() == "E" && b.Name[3] == " "){
                d = "";

                for(i = 4; i < b.Name.length;i++){
                    d+= b.Name[i];
                }
            }
        }

        if (a.Name.length > 3){
            if (a.Name[0].toUpperCase() == "A" && a.Name[1] == " "){
                c = "";

                for(i = 2; i < a.Name.length;i++){
                    c+= a.Name[i];
                }
            }
        }
        if (b.Name.length > 3){
            if (b.Name[0].toUpperCase() == "T" && b.Name[1] == " "){
                d = "";

                for(i = 2; i < b.Name.length;i++){
                    d+= b.Name[i];
                }
            }
        }


        return c.localeCompare(d);  /*Sort By Name*/
      });
    break;

    default     :
      /*Silent is golden*/
    break; 
  }

    if (dirSort){
        return EmpData.reverse();
    }
    else{
        return EmpData;
    }

}


/*THIS CONTROLS SEARCHING, AND EXTRA CRITERIA LIKE 'ARTIST -> THE CLASH'*/
function searching(){
  var SearchString  = $('#search').val().toUpperCase();  /*Uppercase for Case Insentive*/
  var SortBy        = $('#sort').val();
  var dirSort       = $('#order').is(":checked");
  var devMode       = $('#order').is(":checked");
  var onlyShow      = $('#displayType').val();
  var Data          = sorting(AlbumArray,SearchString,SortBy,dirSort);
  var SearchData    = [];
  var CriteriaData    = [];
  var index         = 0;
  var index2        = 0;
  var Name          = '';
  recentSortBy = SortBy;
      recentOnlyShow = onlyShow;

  var onlyShowBy   = $('#onlyShowBy').val();
      recentOnlyShowBy = onlyShowBy;

  //this determines if we've matched the search
  for(i=0; i<Data.length; i++){
    Name      = Data[i].Name.toUpperCase();  /*Uppercase for Case Insentive*/
    if (Name.indexOf(SearchString)>=0){  /*Search By Name*/
      SearchData[index++] = Data[i];
    }
  }

  //we want to determine if we've matched the extra criteria
  for(i=0; i<SearchData.length; i++){

    if (onlyShow == "All"){
        CriteriaData[index2++] = SearchData[i];
    } 
    else if (onlyShowBy == "All"){
        CriteriaData[index2++] = SearchData[i];
    }
    else if (onlyShow == "Qualification" && SearchData[i].Qualifications.includes(onlyShowBy)){
        CriteriaData[index2++] = SearchData[i];
    }
    else if (onlyShow == "Cost"){
              if (onlyShowBy == "Completely Free" && SearchData[i].Cost == "Free"){
                CriteriaData[index2++] = SearchData[i];
              }
              else if (onlyShowBy== "Free With Paid Add-on" && SearchData[i].Cost == "Free With Paid Add-on"){
                CriteriaData[index2++] = SearchData[i];
              }
              else if (onlyShowBy == "Paid" && SearchData[i].Cost == "Paid"){
                CriteriaData[index2++] = SearchData[i];counter++;
              }
              else if (SearchData[i].Cost != "Paid"){
                CriteriaData[index2++] = SearchData[i];counter++;
              }
    }
  }

  display(CriteriaData);  /*Display Sorting Data*/
}

/*THIS CONTROLS CREATING THE DROPDOWN MENUS, such as the list of topics*/
function displayDropdown(){

    var SearchString  = $('#search').val().toUpperCase();  /*Uppercase for Case Insentive*/
    var SortBy        = $('#sort').val();
    var dirSort       = $('#order').is(":checked");
    var onlyShow      = $('#displayType').val();
    var Data          = sorting(AlbumArray,SearchString,SortBy,dirSort);
    var onlyShow = $('#displayType').val();
    var html2 = '';
    //this part controls the show by topic/resource choosing section
    html2 = '<div class="control">Sort: <select name="onlyShowBy" id="onlyShowBy" onchange="searching()" class="standardText">';

    //we want to create a list of all topics, or whatever and then remove all duplicates
    const listOfOptions = [];
    const listOfOptionsNums = [];
    var checkShow = true;

    //not sure if I need this or not

    if (onlyShow == "Cost"){
      listOfOptions.push("Completely Free");
      listOfOptions.push("Free With Paid Add-on");
      listOfOptions.push("Paid");
      listOfOptions.push("Free (Including With Paid Add-on)");
    }

    if (onlyShow == "Qualification"){
      listOfOptions.push("Primary");
      listOfOptions.push("GCSE Maths");
      listOfOptions.push("GCSE Further");
      listOfOptions.push("GCSE Stats");
      listOfOptions.push("A Level Maths");
      listOfOptions.push("A Level Further");
      listOfOptions.push("Supercurricular");
    }

    for (var i=0; i<listOfOptions.length;i++){

          var counter = 0;

          for (var j=0; j<Data.length;j++){

            if (onlyShow == "Cost"){
              if (listOfOptions[i] == "Completely Free" && Data[j].Cost == "Free"){
                counter++;
              }
              else if (listOfOptions[i] == "Free With Paid Add-on" && Data[j].Cost == "Free With Paid Add-on"){
                counter++;
              }
              else if (listOfOptions[i] == "Paid" && Data[j].Cost == "Paid"){
                counter++;
              }
              else if (listOfOptions[i] == "Free (Including With Paid Add-on)" && Data[j].Cost != "Paid"){
                counter++;
              }
            }

            if (onlyShow == "Qualification"){
              if (listOfOptions[i] == "Primary" && Data[j].Qualifications.includes("Primary")){
                counter++;
              }
              else if (listOfOptions[i] == "GCSE Maths" && Data[j].Qualifications.includes("GCSE Maths")){
                counter++;
              }
              else if (listOfOptions[i] == "GCSE Further" && Data[j].Qualifications.includes("GCSE Further")){
                counter++;
              }
              else if (listOfOptions[i] == "GCSE Stats" && Data[j].Qualifications.includes("GCSE Stats")){
                counter++;
              }
              else if (listOfOptions[i] == "A Level Maths" && Data[j].Qualifications.includes("A Level Maths")){
                counter++;
              }
              else if (listOfOptions[i] == "A Level Further" && Data[j].Qualifications.includes("A Level Further")){
                counter++;
              }
              else if (listOfOptions[i] == "Supercurricular" && Data[j].Qualifications.includes("Supercurricular")){
                counter++;
              }
            }


          }
          listOfOptionsNums.push(counter);
    }


      listOfOptions.unshift("All");
      listOfOptionsNums.unshift(0);

        for(var i=0; i<listOfOptions.length;i++){
        if (listOfOptions[i].length > 0)
        {
          if (i != 0){
            html2 += '<option value="' + listOfOptions[i] + '" class="standardText">' + listOfOptions[i] + ' (' + listOfOptionsNums[i] + ') </option>';
          }
          else{
            html2 += '<option value="' + listOfOptions[i] + '" class="standardText">' + listOfOptions[i] + '</option>';
          }
          
        }
        }


    html2 += '</select> </div>';
    if (checkShow)
    {
        $('#choosers').html(html2);//now we push this
    }
    else
    {
        $('#choosers').html("");
    }
}

/*THIS DISPLAYS THE TOPICS*/
function display(Data){
    var html = '';
     var devMode = $('#devm').is(":checked");
  //this part controls the display of albums
  for(var i=0; i<Data.length;i++){
    html+='<div class="album album_' + (i % 7).toString() + '">';//determines which border we give this topic
    html += '<div class="buttonAndImage"><img class="albumCover" src="./images/logos/' + Data[i].Image + '" alt="' + Data[i].Name + ' Logo"></img>';

          //ADDING THE BUTTONS

      if (Data[i].Link.length >= 1){
              html += '<button class="padded" type="submit" onclick="window.open(\'' + Data[i].Link + '\',\'_blank\')">Open Site</button>'
      }
      else{
        html += '<button class="emptyButton" type="submit">Link Unavailable</button>'
      }

      html+='</div>';
      //END OF BUTTONS

    if (devMode){
      html+='<p class="name">'+Data[i].Name+ ' - ID: ' + Data[i].ID + '</p>';
    }
    else{
      html+='<p class="name">'+Data[i].Name+ '</p>';
    }

    html+='<p class="artist">'+ Data[i].Cost + '</p>';

    html+='<p class="artist">'+ Data[i].Qualifications + '</p>';
    


      html+='<p class="boldText">'+ Data[i].Description +'</p>';

      html+='<p class="bolderText">'+ Data[i].GoodFor +'</p>';


      html+='</div>';
  };
  $('#albums').html(html);

  /*Display some info about what is currently being displayed*/
  var SearchString  = $('#search').val().toUpperCase();  /*Uppercase for Case Insentive*/
  var SortBy        = $('#sort').val();
  var dirSort       = $('#order').is(":checked");
  var DataFull          = sorting(AlbumArray,SearchString,SortBy,dirSort);
  var albumCount = '<p>Displaying ' + Data.length + "/" + DataFull.length + " Websites";

  //const mode = Array.from(new Set(allScores)).reduce((prev, curr) => allScores.filter(el => el === curr).length > allScores.filter(el => el === prev).length ? curr : prev);


  $('#albumCount').html(albumCount);

}

function delayedSearching(){
  setTimeout(function() { searching(); }, 50);
}



$('#search').keyup(function(){  /*Live Search, When Pressing any Keys*/
  searching();
});

$('#sort').change(function(){  /*Live Search, When Sort by*/
  searching();
});

$('#order').change(function(){  /*Live Search, When Toggle Button*/
  searching();
});

$('#devm').change(function(){  /*Live Search, When Toggle Button*/
  searching();
});

$('#displayType').change(function(){  /*Live Search, When Toggle Button*/
  displayDropdown();
});

$('#onlyShowBy').change(function(){  /*Live Search, When Toggle Button*/
  displayDropdown();
  recentOnlyShowBy = onlyShowBy;
});


function changeSortDirection(){
    const direction_button = document.getElementById("direction_button");
    if (direction_button.innerHTML == "↑"){
        direction_button.innerHTML = "↓";
    }
    if (direction_button.innerHTML == "↓"){
        direction_button.innerHTML = "↑";
    }
}