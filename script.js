// Sign-Up Function
function signup(){
    let name=document.getElementById("name").value.trim();
    let roll=document.getElementById("roll").value.trim();
    let branch=document.getElementById("branch").value.trim();
    let college=document.getElementById("college").value.trim();
    let sathwik=document.getElementById("sathwik").value.trim();

    if(!name || !roll || !branch || !college || !sathwik){
        alert("దయచేసి అన్ని ఫీల్డ్స్ భర్తీ చేయండి!");
        return;
    }

    // Store in localStorage
    localStorage.setItem("userName",name);
    localStorage.setItem("userRoll",roll);
    localStorage.setItem("userBranch",branch);
    localStorage.setItem("userCollege",college);
    localStorage.setItem("userSathwik",sathwik);

    // Show feed
    document.getElementById("signupDiv").style.display="none";
    document.getElementById("feedDiv").style.display="block";
    document.getElementById("userNameDisplay").innerText=name;
    document.getElementById("sathwikText").innerText=sathwik;
}

// Feed posts array
let posts=[];

// Add new post
function addPost(){
    let newPost=document.getElementById("newPost").value.trim();
    if(!newPost){alert("పోస్ట్ ఖాళీగా ఉండకూడదు!"); return;}
    let userName=localStorage.getItem("userName")||"నామ తెలియదు";

    posts.unshift({name:userName, content:newPost});
    renderPosts();
    document.getElementById("newPost").value="";
}

// Render posts
function renderPosts(){
    let feedArea=document.getElementById("feedArea");
    feedArea.innerHTML="<h3>ఫీడ్:</h3>";
    posts.forEach(post=>{
        let div=document.createElement("div");
        div.className="post";
        div.innerHTML="<h3>"+post.name+"</h3><p>"+post.content+"</p>";
        feedArea.appendChild(div);
    });
}

// Auto-login if data exists
window.onload=function(){
    let name=localStorage.getItem("userName");
    let sathwik=localStorage.getItem("userSathwik");
    if(name && sathwik){
        document.getElementById("signupDiv").style.display="none";
        document.getElementById("feedDiv").style.display="block";
        document.getElementById("userNameDisplay").innerText=name;
        document.getElementById("sathwikText").innerText=sathwik;
    }
}