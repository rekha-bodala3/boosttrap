let likesBtn=document.querySelector('#likes-btn');
    let dislikesBtn=document.querySelector('#dislikes-btn');
      let likesEle=document.querySelector('#likes');
    let dislikesEle=document.querySelector('#dislikes');

    let totalEle=document.querySelector('#total');

    let likes=localStorage.getItem('likes') ? + (localStorage.getItem('likes')) : 0;
        let dislikes=localStorage.getItem('dislikes') ? + (localStorage.getItem('dislikes')) : 0;
    let total=0;

    likesEle.textContent=likes;
    dislikesEle.textContent=dislikes;
    updateTotal();


        likesBtn.addEventListener('click',function()
    {
        likes++;
         localStorage.setItem('likes',likes);
     likesEle.textContent=likes;
     updateTotal();
    });

    dislikesBtn.addEventListener('click',function()
    {
      dislikes++;
        localStorage.setItem('dislikes',dislikes);
     dislikesEle.textContent=dislikes;
     updateTotal();
    });

    function updateTotal()
    {
      total=likes+dislikes;
      totalEle.textContent=total;

    }