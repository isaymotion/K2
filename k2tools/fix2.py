R='/home/claude/k2/'
def sub(p,a,b,c=1):
    s=open(R+p).read(); assert s.count(a)==c,(p,a,s.count(a)); open(R+p,'w').write(s.replace(a,b))
p='js/app.js'
sub(p,"""'#/c/' + KS.manifest[0].id + '/guide') + '">Open a study guide</a>""","""(KS.manifest[0] ? '#/c/' + KS.manifest[0].id + '/guide' : '#/chapters')) + '">Open a study guide</a>""")
sub(p,"""'<header class="page__head"><h1>Glossary of signs and symptoms</h1><p>' + bookN + ' terms from the book’s glossary, plus ' + (GL.list.length - bookN) + ' terms defined within the chapters (tagged with their chapter). Definitions""",
      """'<header class="page__head"><h1>Glossary of signs and symptoms</h1><p>' + bookN + ' terms from the glossary carried over from Kaplan Study (Synopsis of Psychiatry, 12th edition)' + (GL.list.length > bookN ? ', plus ' + (GL.list.length - bookN) + ' terms defined within the chapters (tagged with their chapter)' : '') + '. Definitions""")
sub('js/drugs.js',"Every drug from the pharmacology chapters, arranged","Every drug in the reference, arranged")
