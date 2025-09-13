(function (window) 
{
	//------------------
	var live_con = document.createElement('div');
	live_con.id = 'live_con';
	live_con.style.position = 'absolute';
	live_con.style.left = 0;
	live_con.style.top = 0;
	live_con.style.display = 'contents';//增加设置为了全屏显示
	//------------------
	//console.log( 999999, 'live' );
	var live_player = document.createElement('iframe');
	live_player.id = 'live_player';
	live_player.style.position = 'relative';
	live_player.style.left = 0;
	live_player.style.top = 0;
	live_player.style.border = 0;
	live_player.style.width = '100%';
	live_player.style.height = '100%';
	//------------------
	live_player.scrolling = 'no';
	live_player.allow = 'autoplay; encrypted-media';
	/*live_player.onload = function()
	{
		console.log( 999999, 'onload' );
		live_player.document.target = '_self';
	}*/
	//------------------
	live_con.appendChild( live_player );
	//------------------
	var img = document.createElement('img');
	img.src = 'lunch/live_close.png';
	img.style.position = 'absolute';
	//img.style.left = 0;
	img.style.top = 4;
	img.style.right = 4;
	live_con.appendChild( img );
	//------------------
	//------------------
	window.live_start = function( vidUrl )
	{
		//console.log( 999999, 'live_start' );
		//------------------
		//live_syncStyle();
		//------------------
		live_player.src = vidUrl;
		document.body.appendChild( live_con );
	}
	window.live_stop = function()
	{
		live_player.src = null;
		if( live_con.parentNode ) live_con.parentNode.removeChild( live_con );
		//console.log( 999999, 'live_stop' );
	}
	//------------------
	function live_syncStyle()
	{
		// 获取计算后的样式
		var ts = window.getComputedStyle( document.getElementById('layaCanvas') );
		//------------------
		live_con.style.width = ts.width;
		live_con.style.height = ts.height;
		live_con.style.transform = ts.transform;
		//------------------
		/*live_player.style.width = ts.width;
		live_player.style.height = ts.height;*/
	}
	//window.addEventListener( "resize", do_live_syncStyle );
	function do_live_syncStyle() { setTimeout( live_syncStyle, 100 ); }
	//------------------
	img.addEventListener( 'click', live_stop );
})(window);
