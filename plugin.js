/**
 * Emoji Icons — use native emoji as icons for Thymer collections,
 * Dumb Folders, virtual folders, and pages.
 *
 * Usage:
 *  - Option (Alt) + Click any item in the sidebar to pick or paste an emoji.
 *  - Titles that already start with an emoji (or "NNN <emoji> ...") automatically
 *    render that emoji in the icon slot without duplicating the monochrome icon.
 *
 * Syncs across devices via plugin config.custom.emojiIcons (+ localStorage mirror).
 */

const LS_KEY = 'thymer-emoji-icons-v1';
const SAVE_DELAY = 1200;

const CSS = `
.emj-glyph,
[data-emj-applied] {
	display: inline-flex !important;
	align-items: center;
	justify-content: center;
	font-style: normal !important;
	font-family: "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif !important;
	line-height: 1 !important;
	font-size: 15px !important;
	width: 18px;
	height: 18px;
	flex: 0 0 auto;
	vertical-align: middle;
	opacity: 1 !important;
}
.emj-glyph::before,
[data-emj-applied]::before {
	content: none !important;
	display: none !important;
}
.sidebar-collapsed .sbf-hdr.sbf-folded [data-emj-applied] {
	font-size: 17px !important;
}
.emj-pop {
	position: fixed;
	z-index: 99999;
	width: 332px;
	max-height: 430px;
	display: flex;
	flex-direction: column;
	gap: 7px;
	padding: 10px;
	border-radius: 10px;
	background: var(--bg-panel, #1e1e22);
	color: var(--text-color, #eee);
	border: 1px solid color-mix(in srgb, currentColor 18%, transparent);
	box-shadow: 0 12px 32px rgba(0, 0, 0, 0.42);
	font-family: inherit;
	font-size: 13px;
}
.emj-pop-title {
	font-size: 11px;
	opacity: 0.65;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}
.emj-pop-top {
	display: flex;
	align-items: center;
	gap: 6px;
}
.emj-pop-input {
	flex: 1 1 auto;
	min-width: 0;
	padding: 6px 8px;
	border-radius: 6px;
	border: 1px solid color-mix(in srgb, currentColor 20%, transparent);
	background: color-mix(in srgb, currentColor 6%, transparent);
	color: inherit;
	font: inherit;
	outline: none;
}
.emj-pop-input:focus {
	border-color: color-mix(in srgb, currentColor 45%, transparent);
}
.emj-btn {
	padding: 5px 9px;
	border-radius: 6px;
	border: 1px solid color-mix(in srgb, currentColor 18%, transparent);
	background: color-mix(in srgb, currentColor 8%, transparent);
	color: inherit;
	cursor: pointer;
	font: inherit;
	font-size: 12px;
	white-space: nowrap;
}
.emj-btn:hover {
	background: color-mix(in srgb, currentColor 16%, transparent);
}
.emj-tabs {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 2px;
	padding-bottom: 4px;
	border-bottom: 1px solid color-mix(in srgb, currentColor 12%, transparent);
}
.emj-tab {
	flex: 1 1 0;
	height: 28px;
	display: flex;
	align-items: center;
	justify-content: center;
	border-radius: 6px;
	cursor: pointer;
	font-size: 16px;
	font-family: "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif;
	opacity: 0.55;
	user-select: none;
}
.emj-tab:hover {
	opacity: 0.9;
	background: color-mix(in srgb, currentColor 10%, transparent);
}
.emj-tab.emj-tab-active {
	opacity: 1;
	background: color-mix(in srgb, currentColor 18%, transparent);
}
.emj-grid {
	display: grid;
	grid-template-columns: repeat(8, 1fr);
	gap: 2px;
	overflow-y: auto;
	padding: 2px;
	min-height: 220px;
}
.emj-cell {
	display: flex;
	align-items: center;
	justify-content: center;
	height: 32px;
	border-radius: 6px;
	cursor: pointer;
	font-size: 19px;
	font-family: "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif;
	user-select: none;
}
.emj-cell:hover {
	background: color-mix(in srgb, currentColor 14%, transparent);
}
.emj-cell.emj-active {
	background: color-mix(in srgb, currentColor 24%, transparent);
}
.emj-empty {
	grid-column: 1 / -1;
	padding: 20px 8px;
	text-align: center;
	opacity: 0.55;
	font-size: 12px;
}
.emj-hint {
	font-size: 11px;
	opacity: 0.55;
}
`;

// All 1,923 fully-qualified base Unicode emojis grouped by standard category
const EMOJI_CATS = [["Objects","💡",[["👓","glasses"],["🕶️","sunglasses"],["🥽","goggles"],["🥼","lab coat"],["🦺","safety vest"],["👔","necktie"],["👕","t-shirt"],["👖","jeans"],["🧣","scarf"],["🧤","gloves"],["🧥","coat"],["🧦","socks"],["👗","dress"],["👘","kimono"],["🥻","sari"],["🩱","one-piece swimsuit"],["🩲","briefs"],["🩳","shorts"],["👙","bikini"],["👚","woman’s clothes"],["🪭","folding hand fan"],["👛","purse"],["👜","handbag"],["👝","clutch bag"],["🛍️","shopping bags"],["🎒","backpack"],["🩴","thong sandal"],["👞","man’s shoe"],["👟","running shoe"],["🥾","hiking boot"],["🥿","flat shoe"],["👠","high-heeled shoe"],["👡","woman’s sandal"],["🩰","ballet shoes"],["👢","woman’s boot"],["🪮","hair pick"],["👑","crown"],["👒","woman’s hat"],["🎩","top hat"],["🎓","graduation cap"],["🧢","billed cap"],["🪖","military helmet"],["⛑️","rescue worker’s helmet"],["📿","prayer beads"],["💄","lipstick"],["💍","ring"],["💎","gem stone"],["🔇","muted speaker"],["🔈","speaker low volume"],["🔉","speaker medium volume"],["🔊","speaker high volume"],["📢","loudspeaker"],["📣","megaphone"],["📯","postal horn"],["🔔","bell"],["🔕","bell with slash"],["🎼","musical score"],["🎵","musical note"],["🎶","musical notes"],["🎙️","studio microphone"],["🎚️","level slider"],["🎛️","control knobs"],["🎤","microphone"],["🎧","headphone"],["📻","radio"],["🎷","saxophone"],["🎺","trumpet"],["🪊","trombone"],["🪗","accordion"],["🎸","guitar"],["🎹","musical keyboard"],["🎻","violin"],["🪕","banjo"],["🥁","drum"],["🪘","long drum"],["🪇","maracas"],["🪈","flute"],["🪉","harp"],["📱","mobile phone"],["📲","mobile phone with arrow"],["☎️","telephone"],["📞","telephone receiver"],["📟","pager"],["📠","fax machine"],["🔋","battery"],["🪫","low battery"],["🔌","electric plug"],["💻","laptop"],["🖥️","desktop computer"],["🖨️","printer"],["⌨️","keyboard"],["🖱️","computer mouse"],["🖲️","trackball"],["💽","computer disk"],["💾","floppy disk"],["💿","optical disk"],["📀","dvd"],["🧮","abacus"],["🎥","movie camera"],["🎞️","film frames"],["📽️","film projector"],["🎬","clapper board"],["📺","television"],["📷","camera"],["📸","camera with flash"],["📹","video camera"],["📼","videocassette"],["🔍","magnifying glass tilted left"],["🔎","magnifying glass tilted right"],["🕯️","candle"],["💡","light bulb"],["🔦","flashlight"],["🏮","red paper lantern"],["🪔","diya lamp"],["📔","notebook with decorative cover"],["📕","closed book"],["📖","open book"],["📗","green book"],["📘","blue book"],["📙","orange book"],["📚","books"],["📓","notebook"],["📒","ledger"],["📃","page with curl"],["📜","scroll"],["📄","page facing up"],["📰","newspaper"],["🗞️","rolled-up newspaper"],["📑","bookmark tabs"],["🔖","bookmark"],["🏷️","label"],["🪙","coin"],["💰","money bag"],["🪎","treasure chest"],["💴","yen banknote"],["💵","dollar banknote"],["💶","euro banknote"],["💷","pound banknote"],["💸","money with wings"],["💳","credit card"],["🧾","receipt"],["💹","chart increasing with yen"],["✉️","envelope"],["📧","e-mail"],["📨","incoming envelope"],["📩","envelope with arrow"],["📤","outbox tray"],["📥","inbox tray"],["📦","package"],["📫","closed mailbox with raised flag"],["📪","closed mailbox with lowered flag"],["📬","open mailbox with raised flag"],["📭","open mailbox with lowered flag"],["📮","postbox"],["🗳️","ballot box with ballot"],["✏️","pencil"],["✒️","black nib"],["🖋️","fountain pen"],["🖊️","pen"],["🖌️","paintbrush"],["🖍️","crayon"],["📝","memo"],["🪌","eraser"],["💼","briefcase"],["📁","file folder"],["📂","open file folder"],["🗂️","card index dividers"],["📅","calendar"],["📆","tear-off calendar"],["🗒️","spiral notepad"],["🗓️","spiral calendar"],["📇","card index"],["📈","chart increasing"],["📉","chart decreasing"],["📊","bar chart"],["📋","clipboard"],["📌","pushpin"],["📍","round pushpin"],["📎","paperclip"],["🖇️","linked paperclips"],["📏","straight ruler"],["📐","triangular ruler"],["✂️","scissors"],["🗃️","card file box"],["🗄️","file cabinet"],["🗑️","wastebasket"],["🔒","locked"],["🔓","unlocked"],["🔏","locked with pen"],["🔐","locked with key"],["🔑","key"],["🗝️","old key"],["🪍","net with handle"],["🔨","hammer"],["🪓","axe"],["⛏️","pick"],["⚒️","hammer and pick"],["🛠️","hammer and wrench"],["🗡️","dagger"],["⚔️","crossed swords"],["💣","bomb"],["🪃","boomerang"],["🏹","bow and arrow"],["🛡️","shield"],["🪚","carpentry saw"],["🔧","wrench"],["🪛","screwdriver"],["🔩","nut and bolt"],["⚙️","gear"],["🗜️","clamp"],["⚖️","balance scale"],["🦯","white cane"],["🔗","link"],["⛓️‍💥","broken chain"],["⛓️","chains"],["🪝","hook"],["🧰","toolbox"],["🧲","magnet"],["🪜","ladder"],["🪏","shovel"],["⚗️","alembic"],["🧪","test tube"],["🧫","petri dish"],["🧬","dna"],["🔬","microscope"],["🔭","telescope"],["📡","satellite antenna"],["💉","syringe"],["🩸","drop of blood"],["💊","pill"],["🩹","adhesive bandage"],["🩼","crutch"],["🩺","stethoscope"],["🩻","x-ray"],["🚪","door"],["🛗","elevator"],["🪞","mirror"],["🪟","window"],["🛏️","bed"],["🛋️","couch and lamp"],["🪑","chair"],["🚽","toilet"],["🪠","plunger"],["🚿","shower"],["🛁","bathtub"],["🪤","mouse trap"],["🪒","razor"],["🧴","lotion bottle"],["🧷","safety pin"],["🧹","broom"],["🧺","basket"],["🧻","roll of paper"],["🪣","bucket"],["🧼","soap"],["🫧","bubbles"],["🪥","toothbrush"],["🧽","sponge"],["🧯","fire extinguisher"],["🛒","shopping cart"],["🚬","cigarette"],["⚰️","coffin"],["🪦","headstone"],["⚱️","funeral urn"],["🧿","nazar amulet"],["🪬","hamsa"],["🗿","moai"],["🪧","placard"],["🪪","identification card"]]],["Smileys & Emotion","😀",[["😀","grinning face"],["😃","grinning face with big eyes"],["😄","grinning face with smiling eyes"],["😁","beaming face with smiling eyes"],["😆","grinning squinting face"],["😅","grinning face with sweat"],["🤣","rolling on the floor laughing"],["😂","face with tears of joy"],["🙂","slightly smiling face"],["🙃","upside-down face"],["🫠","melting face"],["🫫","cracking face"],["😉","winking face"],["😊","smiling face with smiling eyes"],["😇","smiling face with halo"],["🥰","smiling face with hearts"],["😍","smiling face with heart-eyes"],["🤩","star-struck"],["😘","face blowing a kiss"],["😗","kissing face"],["☺️","smiling face"],["😚","kissing face with closed eyes"],["😙","kissing face with smiling eyes"],["🥲","smiling face with tear"],["😋","face savoring food"],["😛","face with tongue"],["😜","winking face with tongue"],["🤪","zany face"],["😝","squinting face with tongue"],["🤑","money-mouth face"],["🤗","smiling face with open hands"],["🤭","face with hand over mouth"],["🫢","face with open eyes and hand over mouth"],["🫣","face with peeking eye"],["🤫","shushing face"],["🤔","thinking face"],["🫡","saluting face"],["🤐","zipper-mouth face"],["🤨","face with raised eyebrow"],["😐","neutral face"],["😑","expressionless face"],["😶","face without mouth"],["🫥","dotted line face"],["😶‍🌫️","face in clouds"],["😏","smirking face"],["😒","unamused face"],["🙄","face with rolling eyes"],["😬","grimacing face"],["😮‍💨","face exhaling"],["🤥","lying face"],["🫨","shaking face"],["🙂‍↔️","head shaking horizontally"],["🙂‍↕️","head shaking vertically"],["😌","relieved face"],["😔","pensive face"],["😪","sleepy face"],["🤤","drooling face"],["😴","sleeping face"],["🫩","face with bags under eyes"],["😷","face with medical mask"],["🤒","face with thermometer"],["🤕","face with head-bandage"],["🤢","nauseated face"],["🤮","face vomiting"],["🤧","sneezing face"],["🥵","hot face"],["🥶","cold face"],["🥴","woozy face"],["😵","face with crossed-out eyes"],["😵‍💫","face with spiral eyes"],["🤯","exploding head"],["🤠","cowboy hat face"],["🥳","partying face"],["🥸","disguised face"],["😎","smiling face with sunglasses"],["🤓","nerd face"],["🧐","face with monocle"],["😕","confused face"],["🫤","face with diagonal mouth"],["😟","worried face"],["🙁","slightly frowning face"],["☹️","frowning face"],["😮","face with open mouth"],["😯","hushed face"],["😲","astonished face"],["😳","flushed face"],["🫪","distorted face"],["🥺","pleading face"],["🥹","face holding back tears"],["😦","frowning face with open mouth"],["😧","anguished face"],["😨","fearful face"],["😰","anxious face with sweat"],["😥","sad but relieved face"],["😢","crying face"],["😭","loudly crying face"],["😱","face screaming in fear"],["😖","confounded face"],["😣","persevering face"],["😞","disappointed face"],["😓","downcast face with sweat"],["😩","weary face"],["😫","tired face"],["🥱","yawning face"],["😤","face with steam from nose"],["😡","enraged face"],["😠","angry face"],["🤬","face with symbols on mouth"],["😈","smiling face with horns"],["👿","angry face with horns"],["💀","skull"],["☠️","skull and crossbones"],["💩","pile of poo"],["🤡","clown face"],["👹","ogre"],["👺","goblin"],["👻","ghost"],["👽","alien"],["👾","alien monster"],["🤖","robot"],["😺","grinning cat"],["😸","grinning cat with smiling eyes"],["😹","cat with tears of joy"],["😻","smiling cat with heart-eyes"],["😼","cat with wry smile"],["😽","kissing cat"],["🙀","weary cat"],["😿","crying cat"],["😾","pouting cat"],["🙈","see-no-evil monkey"],["🙉","hear-no-evil monkey"],["🙊","speak-no-evil monkey"],["💌","love letter"],["💘","heart with arrow"],["💝","heart with ribbon"],["💖","sparkling heart"],["💗","growing heart"],["💓","beating heart"],["💞","revolving hearts"],["💕","two hearts"],["💟","heart decoration"],["❣️","heart exclamation"],["💔","broken heart"],["❤️‍🔥","heart on fire"],["❤️‍🩹","mending heart"],["❤️","red heart"],["🩷","pink heart"],["🧡","orange heart"],["💛","yellow heart"],["💚","green heart"],["💙","blue heart"],["🩵","light blue heart"],["💜","purple heart"],["🤎","brown heart"],["🖤","black heart"],["🩶","grey heart"],["🤍","white heart"],["💋","kiss mark"],["💯","hundred points"],["💢","anger symbol"],["🫯","fight cloud"],["💥","collision"],["💫","dizzy"],["💦","sweat droplets"],["💨","dashing away"],["🕳️","hole"],["💬","speech balloon"],["👁️‍🗨️","eye in speech bubble"],["🗨️","left speech bubble"],["🗯️","right anger bubble"],["💭","thought balloon"],["💤","zzz"]]],["People & Body","👋",[["👋","waving hand"],["🤚","raised back of hand"],["🖐️","hand with fingers splayed"],["✋","raised hand"],["🖖","vulcan salute"],["🫱","rightwards hand"],["🫲","leftwards hand"],["🫳","palm down hand"],["🫴","palm up hand"],["🫷","leftwards pushing hand"],["🫸","rightwards pushing hand"],["👌","ok hand"],["🤌","pinched fingers"],["🤏","pinching hand"],["✌️","victory hand"],["🤞","crossed fingers"],["🫰","hand with index finger and thumb crossed"],["🤟","love-you gesture"],["🤘","sign of the horns"],["🤙","call me hand"],["👈","backhand index pointing left"],["👉","backhand index pointing right"],["👆","backhand index pointing up"],["🖕","middle finger"],["👇","backhand index pointing down"],["☝️","index pointing up"],["🫵","index pointing at the viewer"],["👍","thumbs up"],["👎","thumbs down"],["🫹","leftwards thumb sign"],["🫺","rightwards thumb sign"],["✊","raised fist"],["👊","oncoming fist"],["🤛","left-facing fist"],["🤜","right-facing fist"],["👏","clapping hands"],["🙌","raising hands"],["🫶","heart hands"],["👐","open hands"],["🤲","palms up together"],["🤝","handshake"],["🙏","folded hands"],["✍️","writing hand"],["💅","nail polish"],["🤳","selfie"],["💪","flexed biceps"],["🦾","mechanical arm"],["🦿","mechanical leg"],["🦵","leg"],["🦶","foot"],["👂","ear"],["🦻","ear with hearing aid"],["👃","nose"],["🧠","brain"],["🫀","anatomical heart"],["🫁","lungs"],["🦷","tooth"],["🦴","bone"],["👀","eyes"],["👁️","eye"],["👅","tongue"],["👄","mouth"],["🫦","biting lip"],["👶","baby"],["🧒","child"],["👦","boy"],["👧","girl"],["🧑","person"],["👱","person: blond hair"],["👨","man"],["🧔","person: beard"],["🧔‍♂️","man: beard"],["🧔‍♀️","woman: beard"],["👨‍🦰","man: red hair"],["👨‍🦱","man: curly hair"],["👨‍🦳","man: white hair"],["👨‍🦲","man: bald"],["👩","woman"],["👩‍🦰","woman: red hair"],["🧑‍🦰","person: red hair"],["👩‍🦱","woman: curly hair"],["🧑‍🦱","person: curly hair"],["👩‍🦳","woman: white hair"],["🧑‍🦳","person: white hair"],["👩‍🦲","woman: bald"],["🧑‍🦲","person: bald"],["👱‍♀️","woman: blond hair"],["👱‍♂️","man: blond hair"],["🧓","older person"],["👴","old man"],["👵","old woman"],["🙍","person frowning"],["🙍‍♂️","man frowning"],["🙍‍♀️","woman frowning"],["🙎","person pouting"],["🙎‍♂️","man pouting"],["🙎‍♀️","woman pouting"],["🙅","person gesturing no"],["🙅‍♂️","man gesturing no"],["🙅‍♀️","woman gesturing no"],["🙆","person gesturing ok"],["🙆‍♂️","man gesturing ok"],["🙆‍♀️","woman gesturing ok"],["💁","person tipping hand"],["💁‍♂️","man tipping hand"],["💁‍♀️","woman tipping hand"],["🙋","person raising hand"],["🙋‍♂️","man raising hand"],["🙋‍♀️","woman raising hand"],["🧏","deaf person"],["🧏‍♂️","deaf man"],["🧏‍♀️","deaf woman"],["🙇","person bowing"],["🙇‍♂️","man bowing"],["🙇‍♀️","woman bowing"],["🤦","person facepalming"],["🤦‍♂️","man facepalming"],["🤦‍♀️","woman facepalming"],["🤷","person shrugging"],["🤷‍♂️","man shrugging"],["🤷‍♀️","woman shrugging"],["🧑‍⚕️","health worker"],["👨‍⚕️","man health worker"],["👩‍⚕️","woman health worker"],["🧑‍🎓","student"],["👨‍🎓","man student"],["👩‍🎓","woman student"],["🧑‍🏫","teacher"],["👨‍🏫","man teacher"],["👩‍🏫","woman teacher"],["🧑‍⚖️","judge"],["👨‍⚖️","man judge"],["👩‍⚖️","woman judge"],["🧑‍🌾","farmer"],["👨‍🌾","man farmer"],["👩‍🌾","woman farmer"],["🧑‍🍳","cook"],["👨‍🍳","man cook"],["👩‍🍳","woman cook"],["🧑‍🔧","mechanic"],["👨‍🔧","man mechanic"],["👩‍🔧","woman mechanic"],["🧑‍🏭","factory worker"],["👨‍🏭","man factory worker"],["👩‍🏭","woman factory worker"],["🧑‍💼","office worker"],["👨‍💼","man office worker"],["👩‍💼","woman office worker"],["🧑‍🔬","scientist"],["👨‍🔬","man scientist"],["👩‍🔬","woman scientist"],["🧑‍💻","technologist"],["👨‍💻","man technologist"],["👩‍💻","woman technologist"],["🧑‍🎤","singer"],["👨‍🎤","man singer"],["👩‍🎤","woman singer"],["🧑‍🎨","artist"],["👨‍🎨","man artist"],["👩‍🎨","woman artist"],["🧑‍✈️","pilot"],["👨‍✈️","man pilot"],["👩‍✈️","woman pilot"],["🧑‍🚀","astronaut"],["👨‍🚀","man astronaut"],["👩‍🚀","woman astronaut"],["🧑‍🚒","firefighter"],["👨‍🚒","man firefighter"],["👩‍🚒","woman firefighter"],["👮","police officer"],["👮‍♂️","man police officer"],["👮‍♀️","woman police officer"],["🕵️","detective"],["🕵️‍♂️","man detective"],["🕵️‍♀️","woman detective"],["💂","guard"],["💂‍♂️","man guard"],["💂‍♀️","woman guard"],["🥷","ninja"],["👷","construction worker"],["👷‍♂️","man construction worker"],["👷‍♀️","woman construction worker"],["🫅","person with crown"],["🤴","prince"],["👸","princess"],["👳","person wearing turban"],["👳‍♂️","man wearing turban"],["👳‍♀️","woman wearing turban"],["👲","person with skullcap"],["🧕","woman with headscarf"],["🤵","person in tuxedo"],["🤵‍♂️","man in tuxedo"],["🤵‍♀️","woman in tuxedo"],["👰","person with veil"],["👰‍♂️","man with veil"],["👰‍♀️","woman with veil"],["🤰","pregnant woman"],["🫃","pregnant man"],["🫄","pregnant person"],["🤱","breast-feeding"],["👩‍🍼","woman feeding baby"],["👨‍🍼","man feeding baby"],["🧑‍🍼","person feeding baby"],["👼","baby angel"],["🎅","santa claus"],["🤶","mrs. claus"],["🧑‍🎄","mx claus"],["🦸","superhero"],["🦸‍♂️","man superhero"],["🦸‍♀️","woman superhero"],["🦹","supervillain"],["🦹‍♂️","man supervillain"],["🦹‍♀️","woman supervillain"],["🧙","mage"],["🧙‍♂️","man mage"],["🧙‍♀️","woman mage"],["🧚","fairy"],["🧚‍♂️","man fairy"],["🧚‍♀️","woman fairy"],["🧛","vampire"],["🧛‍♂️","man vampire"],["🧛‍♀️","woman vampire"],["🧜","merperson"],["🧜‍♂️","merman"],["🧜‍♀️","mermaid"],["🧝","elf"],["🧝‍♂️","man elf"],["🧝‍♀️","woman elf"],["🧞","genie"],["🧞‍♂️","man genie"],["🧞‍♀️","woman genie"],["🧟","zombie"],["🧟‍♂️","man zombie"],["🧟‍♀️","woman zombie"],["🧌","troll"],["🫈","hairy creature"],["💆","person getting massage"],["💆‍♂️","man getting massage"],["💆‍♀️","woman getting massage"],["💇","person getting haircut"],["💇‍♂️","man getting haircut"],["💇‍♀️","woman getting haircut"],["🚶","person walking"],["🚶‍♂️","man walking"],["🚶‍♀️","woman walking"],["🚶‍➡️","person walking facing right"],["🚶‍♀️‍➡️","woman walking facing right"],["🚶‍♂️‍➡️","man walking facing right"],["🧍","person standing"],["🧍‍♂️","man standing"],["🧍‍♀️","woman standing"],["🧎","person kneeling"],["🧎‍♂️","man kneeling"],["🧎‍♀️","woman kneeling"],["🧎‍➡️","person kneeling facing right"],["🧎‍♀️‍➡️","woman kneeling facing right"],["🧎‍♂️‍➡️","man kneeling facing right"],["🧑‍🦯","person with white cane"],["🧑‍🦯‍➡️","person with white cane facing right"],["👨‍🦯","man with white cane"],["👨‍🦯‍➡️","man with white cane facing right"],["👩‍🦯","woman with white cane"],["👩‍🦯‍➡️","woman with white cane facing right"],["🧑‍🦼","person in motorized wheelchair"],["🧑‍🦼‍➡️","person in motorized wheelchair facing right"],["👨‍🦼","man in motorized wheelchair"],["👨‍🦼‍➡️","man in motorized wheelchair facing right"],["👩‍🦼","woman in motorized wheelchair"],["👩‍🦼‍➡️","woman in motorized wheelchair facing right"],["🧑‍🦽","person in manual wheelchair"],["🧑‍🦽‍➡️","person in manual wheelchair facing right"],["👨‍🦽","man in manual wheelchair"],["👨‍🦽‍➡️","man in manual wheelchair facing right"],["👩‍🦽","woman in manual wheelchair"],["👩‍🦽‍➡️","woman in manual wheelchair facing right"],["🏃","person running"],["🏃‍♂️","man running"],["🏃‍♀️","woman running"],["🏃‍➡️","person running facing right"],["🏃‍♀️‍➡️","woman running facing right"],["🏃‍♂️‍➡️","man running facing right"],["🧑‍🩰","ballet dancer"],["💃","woman dancing"],["🕺","man dancing"],["🕴️","person in suit levitating"],["👯","people with bunny ears"],["👯‍♂️","men with bunny ears"],["👯‍♀️","women with bunny ears"],["🧖","person in steamy room"],["🧖‍♂️","man in steamy room"],["🧖‍♀️","woman in steamy room"],["🧗","person climbing"],["🧗‍♂️","man climbing"],["🧗‍♀️","woman climbing"],["🤺","person fencing"],["🏇","horse racing"],["⛷️","skier"],["🏂","snowboarder"],["🏌️","person golfing"],["🏌️‍♂️","man golfing"],["🏌️‍♀️","woman golfing"],["🏄","person surfing"],["🏄‍♂️","man surfing"],["🏄‍♀️","woman surfing"],["🚣","person rowing boat"],["🚣‍♂️","man rowing boat"],["🚣‍♀️","woman rowing boat"],["🏊","person swimming"],["🏊‍♂️","man swimming"],["🏊‍♀️","woman swimming"],["⛹️","person bouncing ball"],["⛹️‍♂️","man bouncing ball"],["⛹️‍♀️","woman bouncing ball"],["🏋️","person lifting weights"],["🏋️‍♂️","man lifting weights"],["🏋️‍♀️","woman lifting weights"],["🚴","person biking"],["🚴‍♂️","man biking"],["🚴‍♀️","woman biking"],["🚵","person mountain biking"],["🚵‍♂️","man mountain biking"],["🚵‍♀️","woman mountain biking"],["🤸","person cartwheeling"],["🤸‍♂️","man cartwheeling"],["🤸‍♀️","woman cartwheeling"],["🤼","people wrestling"],["🤼‍♂️","men wrestling"],["🤼‍♀️","women wrestling"],["🤽","person playing water polo"],["🤽‍♂️","man playing water polo"],["🤽‍♀️","woman playing water polo"],["🤾","person playing handball"],["🤾‍♂️","man playing handball"],["🤾‍♀️","woman playing handball"],["🤹","person juggling"],["🤹‍♂️","man juggling"],["🤹‍♀️","woman juggling"],["🧘","person in lotus position"],["🧘‍♂️","man in lotus position"],["🧘‍♀️","woman in lotus position"],["🛀","person taking bath"],["🛌","person in bed"],["🧑‍🤝‍🧑","people holding hands"],["👭","women holding hands"],["👫","woman and man holding hands"],["👬","men holding hands"],["💏","kiss"],["👩‍❤️‍💋‍👨","kiss: woman, man"],["👨‍❤️‍💋‍👨","kiss: man, man"],["👩‍❤️‍💋‍👩","kiss: woman, woman"],["💑","couple with heart"],["👩‍❤️‍👨","couple with heart: woman, man"],["👨‍❤️‍👨","couple with heart: man, man"],["👩‍❤️‍👩","couple with heart: woman, woman"],["👨‍👩‍👦","family: man, woman, boy"],["👨‍👩‍👧","family: man, woman, girl"],["👨‍👩‍👧‍👦","family: man, woman, girl, boy"],["👨‍👩‍👦‍👦","family: man, woman, boy, boy"],["👨‍👩‍👧‍👧","family: man, woman, girl, girl"],["👨‍👨‍👦","family: man, man, boy"],["👨‍👨‍👧","family: man, man, girl"],["👨‍👨‍👧‍👦","family: man, man, girl, boy"],["👨‍👨‍👦‍👦","family: man, man, boy, boy"],["👨‍👨‍👧‍👧","family: man, man, girl, girl"],["👩‍👩‍👦","family: woman, woman, boy"],["👩‍👩‍👧","family: woman, woman, girl"],["👩‍👩‍👧‍👦","family: woman, woman, girl, boy"],["👩‍👩‍👦‍👦","family: woman, woman, boy, boy"],["👩‍👩‍👧‍👧","family: woman, woman, girl, girl"],["👨‍👦","family: man, boy"],["👨‍👦‍👦","family: man, boy, boy"],["👨‍👧","family: man, girl"],["👨‍👧‍👦","family: man, girl, boy"],["👨‍👧‍👧","family: man, girl, girl"],["👩‍👦","family: woman, boy"],["👩‍👦‍👦","family: woman, boy, boy"],["👩‍👧","family: woman, girl"],["👩‍👧‍👦","family: woman, girl, boy"],["👩‍👧‍👧","family: woman, girl, girl"],["🗣️","speaking head"],["👤","bust in silhouette"],["👥","busts in silhouette"],["🫂","people hugging"],["👪","family"],["🧑‍🧑‍🧒","family: adult, adult, child"],["🧑‍🧑‍🧒‍🧒","family: adult, adult, child, child"],["🧑‍🧒","family: adult, child"],["🧑‍🧒‍🧒","family: adult, child, child"],["👣","footprints"],["🫆","fingerprint"]]],["Animals & Nature","🌿",[["🐵","monkey face"],["🐒","monkey"],["🦍","gorilla"],["🦧","orangutan"],["🐶","dog face"],["🐕","dog"],["🦮","guide dog"],["🐕‍🦺","service dog"],["🐩","poodle"],["🐺","wolf"],["🦊","fox"],["🦝","raccoon"],["🐱","cat face"],["🐈","cat"],["🐈‍⬛","black cat"],["🦁","lion"],["🐯","tiger face"],["🐅","tiger"],["🐆","leopard"],["🐴","horse face"],["🫎","moose"],["🫏","donkey"],["🐎","horse"],["🦄","unicorn"],["🦓","zebra"],["🦌","deer"],["🦬","bison"],["🐮","cow face"],["🐂","ox"],["🐃","water buffalo"],["🐄","cow"],["🐷","pig face"],["🐖","pig"],["🐗","boar"],["🐽","pig nose"],["🐏","ram"],["🐑","ewe"],["🐐","goat"],["🐪","camel"],["🐫","two-hump camel"],["🦙","llama"],["🦒","giraffe"],["🐘","elephant"],["🦣","mammoth"],["🦏","rhinoceros"],["🦛","hippopotamus"],["🐭","mouse face"],["🐁","mouse"],["🐀","rat"],["🐹","hamster"],["🐰","rabbit face"],["🐇","rabbit"],["🐿️","chipmunk"],["🦫","beaver"],["🦔","hedgehog"],["🦇","bat"],["🐻","bear"],["🐻‍❄️","polar bear"],["🐨","koala"],["🐼","panda"],["🦥","sloth"],["🦦","otter"],["🦨","skunk"],["🦘","kangaroo"],["🦡","badger"],["🐾","paw prints"],["🦃","turkey"],["🐔","chicken"],["🐓","rooster"],["🐣","hatching chick"],["🐤","baby chick"],["🐥","front-facing baby chick"],["🐦","bird"],["🐧","penguin"],["🕊️","dove"],["🦅","eagle"],["🦆","duck"],["🦢","swan"],["🦉","owl"],["🦤","dodo"],["🪶","feather"],["🦩","flamingo"],["🦚","peacock"],["🦜","parrot"],["🪽","wing"],["🐦‍⬛","black bird"],["🪿","goose"],["🐦‍🔥","phoenix"],["🐸","frog"],["🐊","crocodile"],["🐢","turtle"],["🦎","lizard"],["🐍","snake"],["🐲","dragon face"],["🐉","dragon"],["🦕","sauropod"],["🦖","t-rex"],["🐳","spouting whale"],["🐋","whale"],["🐬","dolphin"],["🫍","orca"],["🦭","seal"],["🐟","fish"],["🐠","tropical fish"],["🐡","blowfish"],["🦈","shark"],["🐙","octopus"],["🐚","spiral shell"],["🪸","coral"],["🪼","jellyfish"],["🦀","crab"],["🦞","lobster"],["🦐","shrimp"],["🦑","squid"],["🦪","oyster"],["🐌","snail"],["🦋","butterfly"],["🫌","monarch butterfly"],["🐛","bug"],["🐜","ant"],["🐝","honeybee"],["🪲","beetle"],["🐞","lady beetle"],["🦗","cricket"],["🪳","cockroach"],["🕷️","spider"],["🕸️","spider web"],["🦂","scorpion"],["🦟","mosquito"],["🪰","fly"],["🪱","worm"],["🦠","microbe"],["💐","bouquet"],["🌸","cherry blossom"],["💮","white flower"],["🪷","lotus"],["🏵️","rosette"],["🌹","rose"],["🥀","wilted flower"],["🌺","hibiscus"],["🌻","sunflower"],["🌼","blossom"],["🌷","tulip"],["🪻","hyacinth"],["🌱","seedling"],["🪴","potted plant"],["🌲","evergreen tree"],["🌳","deciduous tree"],["🌴","palm tree"],["🌵","cactus"],["🌾","sheaf of rice"],["🌿","herb"],["☘️","shamrock"],["🍀","four leaf clover"],["🍁","maple leaf"],["🍂","fallen leaf"],["🍃","leaf fluttering in wind"],["🪹","empty nest"],["🪺","nest with eggs"],["🍄","mushroom"],["🪾","leafless tree"]]],["Food & Drink","🍕",[["🍇","grapes"],["🍈","melon"],["🍉","watermelon"],["🍊","tangerine"],["🍋","lemon"],["🍋‍🟩","lime"],["🍌","banana"],["🍍","pineapple"],["🥭","mango"],["🍎","red apple"],["🍏","green apple"],["🍐","pear"],["🍑","peach"],["🍒","cherries"],["🍓","strawberry"],["🫐","blueberries"],["🥝","kiwi fruit"],["🍅","tomato"],["🫒","olive"],["🥥","coconut"],["🥑","avocado"],["🍆","eggplant"],["🥔","potato"],["🥕","carrot"],["🌽","ear of corn"],["🌶️","hot pepper"],["🫑","bell pepper"],["🥒","cucumber"],["🫝","pickle"],["🥬","leafy green"],["🥦","broccoli"],["🧄","garlic"],["🧅","onion"],["🥜","peanuts"],["🫘","beans"],["🌰","chestnut"],["🫚","ginger root"],["🫛","pea pod"],["🍄‍🟫","brown mushroom"],["🫜","root vegetable"],["🍞","bread"],["🥐","croissant"],["🥖","baguette bread"],["🫓","flatbread"],["🥨","pretzel"],["🥯","bagel"],["🥞","pancakes"],["🧇","waffle"],["🧀","cheese wedge"],["🍖","meat on bone"],["🍗","poultry leg"],["🥩","cut of meat"],["🥓","bacon"],["🍔","hamburger"],["🍟","french fries"],["🍕","pizza"],["🌭","hot dog"],["🥪","sandwich"],["🌮","taco"],["🌯","burrito"],["🫔","tamale"],["🥙","stuffed flatbread"],["🧆","falafel"],["🥚","egg"],["🍳","cooking"],["🥘","shallow pan of food"],["🍲","pot of food"],["🫕","fondue"],["🥣","bowl with spoon"],["🥗","green salad"],["🍿","popcorn"],["🧈","butter"],["🧂","salt"],["🥫","canned food"],["🍱","bento box"],["🍘","rice cracker"],["🍙","rice ball"],["🍚","cooked rice"],["🍛","curry rice"],["🍜","steaming bowl"],["🍝","spaghetti"],["🍠","roasted sweet potato"],["🍢","oden"],["🍣","sushi"],["🍤","fried shrimp"],["🍥","fish cake with swirl"],["🥮","moon cake"],["🍡","dango"],["🥟","dumpling"],["🥠","fortune cookie"],["🥡","takeout box"],["🍦","soft ice cream"],["🍧","shaved ice"],["🍨","ice cream"],["🍩","doughnut"],["🍪","cookie"],["🎂","birthday cake"],["🍰","shortcake"],["🧁","cupcake"],["🥧","pie"],["🍫","chocolate bar"],["🍬","candy"],["🍭","lollipop"],["🍮","custard"],["🍯","honey pot"],["🍼","baby bottle"],["🥛","glass of milk"],["☕","hot beverage"],["🫖","teapot"],["🍵","teacup without handle"],["🍶","sake"],["🍾","bottle with popping cork"],["🍷","wine glass"],["🍸","cocktail glass"],["🍹","tropical drink"],["🍺","beer mug"],["🍻","clinking beer mugs"],["🥂","clinking glasses"],["🥃","tumbler glass"],["🫗","pouring liquid"],["🥤","cup with straw"],["🧋","bubble tea"],["🧃","beverage box"],["🧉","mate"],["🧊","ice"],["🥢","chopsticks"],["🍽️","fork and knife with plate"],["🍴","fork and knife"],["🥄","spoon"],["🔪","kitchen knife"],["🫙","jar"],["🏺","amphora"]]],["Travel & Places","✈️",[["🌍","globe showing europe-africa"],["🌎","globe showing americas"],["🌏","globe showing asia-australia"],["🌐","globe with meridians"],["🗺️","world map"],["🗾","map of japan"],["🧭","compass"],["🏔️","snow-capped mountain"],["⛰️","mountain"],["🛘","landslide"],["🌋","volcano"],["🗻","mount fuji"],["🏕️","camping"],["🏖️","beach with umbrella"],["🏜️","desert"],["🏝️","desert island"],["🏞️","national park"],["🏟️","stadium"],["🏛️","classical building"],["🏗️","building construction"],["🧱","brick"],["🪨","rock"],["🪵","wood"],["🛖","hut"],["🏘️","houses"],["🏚️","derelict house"],["🏠","house"],["🏡","house with garden"],["🏢","office building"],["🏣","japanese post office"],["🏤","post office"],["🏥","hospital"],["🏦","bank"],["🏨","hotel"],["🏩","love hotel"],["🏪","convenience store"],["🏫","school"],["🏬","department store"],["🏭","factory"],["🏯","japanese castle"],["🏰","castle"],["💒","wedding"],["🗼","tokyo tower"],["🗽","statue of liberty"],["⛪","church"],["🕌","mosque"],["🛕","hindu temple"],["🕍","synagogue"],["⛩️","shinto shrine"],["🕋","kaaba"],["⛲","fountain"],["⛺","tent"],["🌁","foggy"],["🌃","night with stars"],["🏙️","cityscape"],["🌄","sunrise over mountains"],["🌅","sunrise"],["🌆","cityscape at dusk"],["🌇","sunset"],["🌉","bridge at night"],["♨️","hot springs"],["🎠","carousel horse"],["🛝","playground slide"],["🎡","ferris wheel"],["🎢","roller coaster"],["💈","barber pole"],["🎪","circus tent"],["🚂","locomotive"],["🚃","railway car"],["🚄","high-speed train"],["🚅","bullet train"],["🚆","train"],["🚇","metro"],["🚈","light rail"],["🚉","station"],["🚊","tram"],["🚝","monorail"],["🚞","mountain railway"],["🚋","tram car"],["🚌","bus"],["🚍","oncoming bus"],["🚎","trolleybus"],["🚐","minibus"],["🚑","ambulance"],["🚒","fire engine"],["🚓","police car"],["🚔","oncoming police car"],["🚕","taxi"],["🚖","oncoming taxi"],["🚗","automobile"],["🚘","oncoming automobile"],["🚙","sport utility vehicle"],["🛻","pickup truck"],["🚚","delivery truck"],["🚛","articulated lorry"],["🚜","tractor"],["🏎️","racing car"],["🏍️","motorcycle"],["🛵","motor scooter"],["🦽","manual wheelchair"],["🦼","motorized wheelchair"],["🛺","auto rickshaw"],["🚲","bicycle"],["🛴","kick scooter"],["🛹","skateboard"],["🛼","roller skate"],["🚏","bus stop"],["🛣️","motorway"],["🛤️","railway track"],["🛢️","oil drum"],["⛽","fuel pump"],["🛞","wheel"],["🚨","police car light"],["🚥","horizontal traffic light"],["🚦","vertical traffic light"],["🛑","stop sign"],["🚧","construction"],["🛙","lighthouse"],["⚓","anchor"],["🛟","ring buoy"],["⛵","sailboat"],["🛶","canoe"],["🚤","speedboat"],["🛳️","passenger ship"],["⛴️","ferry"],["🛥️","motor boat"],["🚢","ship"],["✈️","airplane"],["🛩️","small airplane"],["🛫","airplane departure"],["🛬","airplane arrival"],["🪂","parachute"],["💺","seat"],["🚁","helicopter"],["🚟","suspension railway"],["🚠","mountain cableway"],["🚡","aerial tramway"],["🛰️","satellite"],["🚀","rocket"],["🛸","flying saucer"],["🛎️","bellhop bell"],["🧳","luggage"],["⌛","hourglass done"],["⏳","hourglass not done"],["⌚","watch"],["⏰","alarm clock"],["⏱️","stopwatch"],["⏲️","timer clock"],["🕰️","mantelpiece clock"],["🕛","twelve o’clock"],["🕧","twelve-thirty"],["🕐","one o’clock"],["🕜","one-thirty"],["🕑","two o’clock"],["🕝","two-thirty"],["🕒","three o’clock"],["🕞","three-thirty"],["🕓","four o’clock"],["🕟","four-thirty"],["🕔","five o’clock"],["🕠","five-thirty"],["🕕","six o’clock"],["🕡","six-thirty"],["🕖","seven o’clock"],["🕢","seven-thirty"],["🕗","eight o’clock"],["🕣","eight-thirty"],["🕘","nine o’clock"],["🕤","nine-thirty"],["🕙","ten o’clock"],["🕥","ten-thirty"],["🕚","eleven o’clock"],["🕦","eleven-thirty"],["🌑","new moon"],["🌒","waxing crescent moon"],["🌓","first quarter moon"],["🌔","waxing gibbous moon"],["🌕","full moon"],["🌖","waning gibbous moon"],["🌗","last quarter moon"],["🌘","waning crescent moon"],["🌙","crescent moon"],["🌚","new moon face"],["🌛","first quarter moon face"],["🌜","last quarter moon face"],["🌡️","thermometer"],["☀️","sun"],["🌝","full moon face"],["🌞","sun with face"],["🪐","ringed planet"],["⭐","star"],["🌟","glowing star"],["🌠","shooting star"],["🌌","milky way"],["☁️","cloud"],["⛅","sun behind cloud"],["⛈️","cloud with lightning and rain"],["🌤️","sun behind small cloud"],["🌥️","sun behind large cloud"],["🌦️","sun behind rain cloud"],["🌧️","cloud with rain"],["🌨️","cloud with snow"],["🌩️","cloud with lightning"],["🌪️","tornado"],["🌫️","fog"],["🌬️","wind face"],["🌀","cyclone"],["🌈","rainbow"],["🌂","closed umbrella"],["☂️","umbrella"],["☔","umbrella with rain drops"],["⛱️","umbrella on ground"],["⚡","high voltage"],["❄️","snowflake"],["☃️","snowman"],["⛄","snowman without snow"],["☄️","comet"],["🪋","meteor"],["🔥","fire"],["💧","droplet"],["🌊","water wave"]]],["Activities","⚽",[["🎃","jack-o-lantern"],["🎄","christmas tree"],["🎆","fireworks"],["🎇","sparkler"],["🧨","firecracker"],["✨","sparkles"],["🎈","balloon"],["🎉","party popper"],["🎊","confetti ball"],["🎋","tanabata tree"],["🎍","pine decoration"],["🎎","japanese dolls"],["🎏","carp streamer"],["🎐","wind chime"],["🎑","moon viewing ceremony"],["🧧","red envelope"],["🎀","ribbon"],["🎁","wrapped gift"],["🎗️","reminder ribbon"],["🎟️","admission tickets"],["🎫","ticket"],["🎖️","military medal"],["🏆","trophy"],["🏅","sports medal"],["🥇","1st place medal"],["🥈","2nd place medal"],["🥉","3rd place medal"],["⚽","soccer ball"],["⚾","baseball"],["🥎","softball"],["🏀","basketball"],["🏐","volleyball"],["🏈","american football"],["🏉","rugby football"],["🎾","tennis"],["🥏","flying disc"],["🎳","bowling"],["🏏","cricket game"],["🏑","field hockey"],["🏒","ice hockey"],["🥍","lacrosse"],["🏓","ping pong"],["🏸","badminton"],["🥊","boxing glove"],["🥋","martial arts uniform"],["🥅","goal net"],["⛳","flag in hole"],["⛸️","ice skate"],["🎣","fishing pole"],["🤿","diving mask"],["🎽","running shirt"],["🎿","skis"],["🛷","sled"],["🥌","curling stone"],["🎯","bullseye"],["🪀","yo-yo"],["🪁","kite"],["🔫","water pistol"],["🎱","pool 8 ball"],["🔮","crystal ball"],["🪄","magic wand"],["🎮","video game"],["🕹️","joystick"],["🎰","slot machine"],["🎲","game die"],["🧩","puzzle piece"],["🧸","teddy bear"],["🪅","piñata"],["🪩","mirror ball"],["🪆","nesting dolls"],["♠️","spade suit"],["♥️","heart suit"],["♦️","diamond suit"],["♣️","club suit"],["♟️","chess pawn"],["🃏","joker"],["🀄","mahjong red dragon"],["🎴","flower playing cards"],["🎭","performing arts"],["🖼️","framed picture"],["🎨","artist palette"],["🧵","thread"],["🪡","sewing needle"],["🧶","yarn"],["🪢","knot"]]],["Symbols","❤️",[["🏧","atm sign"],["🚮","litter in bin sign"],["🚰","potable water"],["♿","wheelchair symbol"],["🚹","men’s room"],["🚺","women’s room"],["🚻","restroom"],["🚼","baby symbol"],["🚾","water closet"],["🛂","passport control"],["🛃","customs"],["🛄","baggage claim"],["🛅","left luggage"],["⚠️","warning"],["🚸","children crossing"],["⛔","no entry"],["🚫","prohibited"],["🚳","no bicycles"],["🚭","no smoking"],["🚯","no littering"],["🚱","non-potable water"],["🚷","no pedestrians"],["📵","no mobile phones"],["🔞","no one under eighteen"],["☢️","radioactive"],["☣️","biohazard"],["⬆️","up arrow"],["↗️","up-right arrow"],["➡️","right arrow"],["↘️","down-right arrow"],["⬇️","down arrow"],["↙️","down-left arrow"],["⬅️","left arrow"],["↖️","up-left arrow"],["↕️","up-down arrow"],["↔️","left-right arrow"],["↩️","right arrow curving left"],["↪️","left arrow curving right"],["⤴️","right arrow curving up"],["⤵️","right arrow curving down"],["🔃","clockwise vertical arrows"],["🔄","counterclockwise arrows button"],["🔙","back arrow"],["🔚","end arrow"],["🔛","on! arrow"],["🔜","soon arrow"],["🔝","top arrow"],["🛐","place of worship"],["⚛️","atom symbol"],["🕉️","om"],["✡️","star of david"],["☸️","wheel of dharma"],["☯️","yin yang"],["✝️","latin cross"],["☦️","orthodox cross"],["☪️","star and crescent"],["☮️","peace symbol"],["🕎","menorah"],["🔯","dotted six-pointed star"],["🪯","khanda"],["♈","aries"],["♉","taurus"],["♊","gemini"],["♋","cancer"],["♌","leo"],["♍","virgo"],["♎","libra"],["♏","scorpio"],["♐","sagittarius"],["♑","capricorn"],["♒","aquarius"],["♓","pisces"],["⛎","ophiuchus"],["🔀","shuffle tracks button"],["🔁","repeat button"],["🔂","repeat single button"],["▶️","play button"],["⏩","fast-forward button"],["⏭️","next track button"],["⏯️","play or pause button"],["◀️","reverse button"],["⏪","fast reverse button"],["⏮️","last track button"],["🔼","upwards button"],["⏫","fast up button"],["🔽","downwards button"],["⏬","fast down button"],["⏸️","pause button"],["⏹️","stop button"],["⏺️","record button"],["⏏️","eject button"],["🎦","cinema"],["🔅","dim button"],["🔆","bright button"],["📶","antenna bars"],["🛜","wireless"],["📳","vibration mode"],["📴","mobile phone off"],["♀️","female sign"],["♂️","male sign"],["⚧️","transgender symbol"],["✖️","multiply"],["➕","plus"],["➖","minus"],["➗","divide"],["🟰","heavy equals sign"],["♾️","infinity"],["‼️","double exclamation mark"],["⁉️","exclamation question mark"],["❓","red question mark"],["❔","white question mark"],["❕","white exclamation mark"],["❗","red exclamation mark"],["〰️","wavy dash"],["💱","currency exchange"],["💲","heavy dollar sign"],["⚕️","medical symbol"],["♻️","recycling symbol"],["⚜️","fleur-de-lis"],["🔱","trident emblem"],["📛","name badge"],["🔰","japanese symbol for beginner"],["⭕","hollow red circle"],["✅","check mark button"],["☑️","check box with check"],["✔️","check mark"],["❌","cross mark"],["❎","cross mark button"],["➰","curly loop"],["➿","double curly loop"],["〽️","part alternation mark"],["✳️","eight-spoked asterisk"],["✴️","eight-pointed star"],["❇️","sparkle"],["©️","copyright"],["®️","registered"],["™️","trade mark"],["🫟","splatter"],["#️⃣","keycap: #"],["*️⃣","keycap: *"],["0️⃣","keycap: 0"],["1️⃣","keycap: 1"],["2️⃣","keycap: 2"],["3️⃣","keycap: 3"],["4️⃣","keycap: 4"],["5️⃣","keycap: 5"],["6️⃣","keycap: 6"],["7️⃣","keycap: 7"],["8️⃣","keycap: 8"],["9️⃣","keycap: 9"],["🔟","keycap: 10"],["🔠","input latin uppercase"],["🔡","input latin lowercase"],["🔢","input numbers"],["🔣","input symbols"],["🔤","input latin letters"],["🅰️","a button (blood type)"],["🆎","ab button (blood type)"],["🅱️","b button (blood type)"],["🆑","cl button"],["🆒","cool button"],["🆓","free button"],["ℹ️","information"],["🆔","id button"],["Ⓜ️","circled m"],["🆕","new button"],["🆖","ng button"],["🅾️","o button (blood type)"],["🆗","ok button"],["🅿️","p button"],["🆘","sos button"],["🆙","up! button"],["🆚","vs button"],["🈁","japanese “here” button"],["🈂️","japanese “service charge” button"],["🈷️","japanese “monthly amount” button"],["🈶","japanese “not free of charge” button"],["🈯","japanese “reserved” button"],["🉐","japanese “bargain” button"],["🈹","japanese “discount” button"],["🈚","japanese “free of charge” button"],["🈲","japanese “prohibited” button"],["🉑","japanese “acceptable” button"],["🈸","japanese “application” button"],["🈴","japanese “passing grade” button"],["🈳","japanese “vacancy” button"],["㊗️","japanese “congratulations” button"],["㊙️","japanese “secret” button"],["🈺","japanese “open for business” button"],["🈵","japanese “no vacancy” button"],["🔴","red circle"],["🟠","orange circle"],["🟡","yellow circle"],["🟢","green circle"],["🔵","blue circle"],["🟣","purple circle"],["🟤","brown circle"],["⚫","black circle"],["⚪","white circle"],["🟥","red square"],["🟧","orange square"],["🟨","yellow square"],["🟩","green square"],["🟦","blue square"],["🟪","purple square"],["🟫","brown square"],["⬛","black large square"],["⬜","white large square"],["◼️","black medium square"],["◻️","white medium square"],["◾","black medium-small square"],["◽","white medium-small square"],["▪️","black small square"],["▫️","white small square"],["🔶","large orange diamond"],["🔷","large blue diamond"],["🔸","small orange diamond"],["🔹","small blue diamond"],["🔺","red triangle pointed up"],["🔻","red triangle pointed down"],["💠","diamond with a dot"],["🔘","radio button"],["🔳","white square button"],["🔲","black square button"]]],["Flags","🏁",[["🏁","chequered flag"],["🚩","triangular flag"],["🎌","crossed flags"],["🏴","black flag"],["🏳️","white flag"],["🏳️‍🌈","rainbow flag"],["🏳️‍⚧️","transgender flag"],["🏴‍☠️","pirate flag"],["🇦🇨","flag: ascension island"],["🇦🇩","flag: andorra"],["🇦🇪","flag: united arab emirates"],["🇦🇫","flag: afghanistan"],["🇦🇬","flag: antigua & barbuda"],["🇦🇮","flag: anguilla"],["🇦🇱","flag: albania"],["🇦🇲","flag: armenia"],["🇦🇴","flag: angola"],["🇦🇶","flag: antarctica"],["🇦🇷","flag: argentina"],["🇦🇸","flag: american samoa"],["🇦🇹","flag: austria"],["🇦🇺","flag: australia"],["🇦🇼","flag: aruba"],["🇦🇽","flag: åland islands"],["🇦🇿","flag: azerbaijan"],["🇧🇦","flag: bosnia & herzegovina"],["🇧🇧","flag: barbados"],["🇧🇩","flag: bangladesh"],["🇧🇪","flag: belgium"],["🇧🇫","flag: burkina faso"],["🇧🇬","flag: bulgaria"],["🇧🇭","flag: bahrain"],["🇧🇮","flag: burundi"],["🇧🇯","flag: benin"],["🇧🇱","flag: st. barthélemy"],["🇧🇲","flag: bermuda"],["🇧🇳","flag: brunei"],["🇧🇴","flag: bolivia"],["🇧🇶","flag: caribbean netherlands"],["🇧🇷","flag: brazil"],["🇧🇸","flag: bahamas"],["🇧🇹","flag: bhutan"],["🇧🇻","flag: bouvet island"],["🇧🇼","flag: botswana"],["🇧🇾","flag: belarus"],["🇧🇿","flag: belize"],["🇨🇦","flag: canada"],["🇨🇨","flag: cocos (keeling) islands"],["🇨🇩","flag: congo - kinshasa"],["🇨🇫","flag: central african republic"],["🇨🇬","flag: congo - brazzaville"],["🇨🇭","flag: switzerland"],["🇨🇮","flag: côte d’ivoire"],["🇨🇰","flag: cook islands"],["🇨🇱","flag: chile"],["🇨🇲","flag: cameroon"],["🇨🇳","flag: china"],["🇨🇴","flag: colombia"],["🇨🇵","flag: clipperton island"],["🇨🇶","flag: sark"],["🇨🇷","flag: costa rica"],["🇨🇺","flag: cuba"],["🇨🇻","flag: cape verde"],["🇨🇼","flag: curaçao"],["🇨🇽","flag: christmas island"],["🇨🇾","flag: cyprus"],["🇨🇿","flag: czechia"],["🇩🇪","flag: germany"],["🇩🇬","flag: diego garcia"],["🇩🇯","flag: djibouti"],["🇩🇰","flag: denmark"],["🇩🇲","flag: dominica"],["🇩🇴","flag: dominican republic"],["🇩🇿","flag: algeria"],["🇪🇦","flag: ceuta & melilla"],["🇪🇨","flag: ecuador"],["🇪🇪","flag: estonia"],["🇪🇬","flag: egypt"],["🇪🇭","flag: western sahara"],["🇪🇷","flag: eritrea"],["🇪🇸","flag: spain"],["🇪🇹","flag: ethiopia"],["🇪🇺","flag: european union"],["🇫🇮","flag: finland"],["🇫🇯","flag: fiji"],["🇫🇰","flag: falkland islands"],["🇫🇲","flag: micronesia"],["🇫🇴","flag: faroe islands"],["🇫🇷","flag: france"],["🇬🇦","flag: gabon"],["🇬🇧","flag: united kingdom"],["🇬🇩","flag: grenada"],["🇬🇪","flag: georgia"],["🇬🇫","flag: french guiana"],["🇬🇬","flag: guernsey"],["🇬🇭","flag: ghana"],["🇬🇮","flag: gibraltar"],["🇬🇱","flag: greenland"],["🇬🇲","flag: gambia"],["🇬🇳","flag: guinea"],["🇬🇵","flag: guadeloupe"],["🇬🇶","flag: equatorial guinea"],["🇬🇷","flag: greece"],["🇬🇸","flag: south georgia & south sandwich islands"],["🇬🇹","flag: guatemala"],["🇬🇺","flag: guam"],["🇬🇼","flag: guinea-bissau"],["🇬🇾","flag: guyana"],["🇭🇰","flag: hong kong sar china"],["🇭🇲","flag: heard island & mcdonald islands"],["🇭🇳","flag: honduras"],["🇭🇷","flag: croatia"],["🇭🇹","flag: haiti"],["🇭🇺","flag: hungary"],["🇮🇨","flag: canary islands"],["🇮🇩","flag: indonesia"],["🇮🇪","flag: ireland"],["🇮🇱","flag: israel"],["🇮🇲","flag: isle of man"],["🇮🇳","flag: india"],["🇮🇴","flag: british indian ocean territory"],["🇮🇶","flag: iraq"],["🇮🇷","flag: iran"],["🇮🇸","flag: iceland"],["🇮🇹","flag: italy"],["🇯🇪","flag: jersey"],["🇯🇲","flag: jamaica"],["🇯🇴","flag: jordan"],["🇯🇵","flag: japan"],["🇰🇪","flag: kenya"],["🇰🇬","flag: kyrgyzstan"],["🇰🇭","flag: cambodia"],["🇰🇮","flag: kiribati"],["🇰🇲","flag: comoros"],["🇰🇳","flag: st. kitts & nevis"],["🇰🇵","flag: north korea"],["🇰🇷","flag: south korea"],["🇰🇼","flag: kuwait"],["🇰🇾","flag: cayman islands"],["🇰🇿","flag: kazakhstan"],["🇱🇦","flag: laos"],["🇱🇧","flag: lebanon"],["🇱🇨","flag: st. lucia"],["🇱🇮","flag: liechtenstein"],["🇱🇰","flag: sri lanka"],["🇱🇷","flag: liberia"],["🇱🇸","flag: lesotho"],["🇱🇹","flag: lithuania"],["🇱🇺","flag: luxembourg"],["🇱🇻","flag: latvia"],["🇱🇾","flag: libya"],["🇲🇦","flag: morocco"],["🇲🇨","flag: monaco"],["🇲🇩","flag: moldova"],["🇲🇪","flag: montenegro"],["🇲🇫","flag: st. martin"],["🇲🇬","flag: madagascar"],["🇲🇭","flag: marshall islands"],["🇲🇰","flag: north macedonia"],["🇲🇱","flag: mali"],["🇲🇲","flag: myanmar (burma)"],["🇲🇳","flag: mongolia"],["🇲🇴","flag: macao sar china"],["🇲🇵","flag: northern mariana islands"],["🇲🇶","flag: martinique"],["🇲🇷","flag: mauritania"],["🇲🇸","flag: montserrat"],["🇲🇹","flag: malta"],["🇲🇺","flag: mauritius"],["🇲🇻","flag: maldives"],["🇲🇼","flag: malawi"],["🇲🇽","flag: mexico"],["🇲🇾","flag: malaysia"],["🇲🇿","flag: mozambique"],["🇳🇦","flag: namibia"],["🇳🇨","flag: new caledonia"],["🇳🇪","flag: niger"],["🇳🇫","flag: norfolk island"],["🇳🇬","flag: nigeria"],["🇳🇮","flag: nicaragua"],["🇳🇱","flag: netherlands"],["🇳🇴","flag: norway"],["🇳🇵","flag: nepal"],["🇳🇷","flag: nauru"],["🇳🇺","flag: niue"],["🇳🇿","flag: new zealand"],["🇴🇲","flag: oman"],["🇵🇦","flag: panama"],["🇵🇪","flag: peru"],["🇵🇫","flag: french polynesia"],["🇵🇬","flag: papua new guinea"],["🇵🇭","flag: philippines"],["🇵🇰","flag: pakistan"],["🇵🇱","flag: poland"],["🇵🇲","flag: st. pierre & miquelon"],["🇵🇳","flag: pitcairn islands"],["🇵🇷","flag: puerto rico"],["🇵🇸","flag: palestinian territories"],["🇵🇹","flag: portugal"],["🇵🇼","flag: palau"],["🇵🇾","flag: paraguay"],["🇶🇦","flag: qatar"],["🇷🇪","flag: réunion"],["🇷🇴","flag: romania"],["🇷🇸","flag: serbia"],["🇷🇺","flag: russia"],["🇷🇼","flag: rwanda"],["🇸🇦","flag: saudi arabia"],["🇸🇧","flag: solomon islands"],["🇸🇨","flag: seychelles"],["🇸🇩","flag: sudan"],["🇸🇪","flag: sweden"],["🇸🇬","flag: singapore"],["🇸🇭","flag: st. helena, ascension & tristan da cunha"],["🇸🇮","flag: slovenia"],["🇸🇯","flag: svalbard & jan mayen"],["🇸🇰","flag: slovakia"],["🇸🇱","flag: sierra leone"],["🇸🇲","flag: san marino"],["🇸🇳","flag: senegal"],["🇸🇴","flag: somalia"],["🇸🇷","flag: suriname"],["🇸🇸","flag: south sudan"],["🇸🇹","flag: são tomé & príncipe"],["🇸🇻","flag: el salvador"],["🇸🇽","flag: sint maarten"],["🇸🇾","flag: syria"],["🇸🇿","flag: eswatini"],["🇹🇦","flag: tristan da cunha"],["🇹🇨","flag: turks & caicos islands"],["🇹🇩","flag: chad"],["🇹🇫","flag: french southern and antarctic lands"],["🇹🇬","flag: togo"],["🇹🇭","flag: thailand"],["🇹🇯","flag: tajikistan"],["🇹🇰","flag: tokelau"],["🇹🇱","flag: timor-leste"],["🇹🇲","flag: turkmenistan"],["🇹🇳","flag: tunisia"],["🇹🇴","flag: tonga"],["🇹🇷","flag: türkiye"],["🇹🇹","flag: trinidad & tobago"],["🇹🇻","flag: tuvalu"],["🇹🇼","flag: taiwan"],["🇹🇿","flag: tanzania"],["🇺🇦","flag: ukraine"],["🇺🇬","flag: uganda"],["🇺🇲","flag: u.s. outlying islands"],["🇺🇳","flag: united nations"],["🇺🇸","flag: united states"],["🇺🇾","flag: uruguay"],["🇺🇿","flag: uzbekistan"],["🇻🇦","flag: vatican city"],["🇻🇨","flag: st. vincent & grenadines"],["🇻🇪","flag: venezuela"],["🇻🇬","flag: british virgin islands"],["🇻🇮","flag: u.s. virgin islands"],["🇻🇳","flag: vietnam"],["🇻🇺","flag: vanuatu"],["🇼🇫","flag: wallis & futuna"],["🇼🇸","flag: samoa"],["🇽🇰","flag: kosovo"],["🇾🇪","flag: yemen"],["🇾🇹","flag: mayotte"],["🇿🇦","flag: south africa"],["🇿🇲","flag: zambia"],["🇿🇼","flag: zimbabwe"],["🏴󠁧󠁢󠁥󠁮󠁧󠁿","flag: england"],["🏴󠁧󠁢󠁳󠁣󠁴󠁿","flag: scotland"],["🏴󠁧󠁢󠁷󠁬󠁳󠁿","flag: wales"]]]];

const EMOJI_ATOM = '(?:[\\u{1F1E6}-\\u{1F1FF}]{2})|(?:[\\u{1F300}-\\u{1FAFF}\\u{2600}-\\u{27BF}\\u{2300}-\\u{23FF}\\u{2B50}\\u{2B55}\\u{231A}\\u{231B}\\u{23E9}-\\u{23F3}\\u{23F8}-\\u{23FA}](?:\\uFE0F|\\uFE0E)?(?:[\\u{1F3FB}-\\u{1F3FF}])?(?:\\u200D[\\u{1F300}-\\u{1FAFF}\\u{2600}-\\u{27BF}\\u200D\\uFE0F\\u{1F3FB}-\\u{1F3FF}]+)*)';
const LEADING_EMOJI_RE = new RegExp('^(' + EMOJI_ATOM + ')\\s+(.+)$', 'u');
const NUMBERED_EMOJI_RE = new RegExp('^(\\d{3})\\s+(' + EMOJI_ATOM + ')\\s+(.+)$', 'u');
const SINGLE_EMOJI_RE = new RegExp('^(?:' + EMOJI_ATOM + ')$', 'u');

class Plugin extends AppPlugin {
	_token = null;
	_rev = 0;
	_byKey = {};
	_dirty = false;
	_saveTimer = null;
	_observer = null;
	_applying = false;
	_listeners = [];
	_pop = null;
	_activeCat = 0;

	onLoad() {
		this._token = 'emj-' + Date.now() + '-' + Math.random().toString(36).slice(2);
		window.__emjActive = this._token;

		this.ui.injectCSS(CSS);
		document.querySelectorAll('.emj-pop, .emj-backdrop, .emj-injected, [data-emj-cell]').forEach((n) => n.remove());
		document.querySelectorAll('[data-emj-grid]').forEach((n) => delete n.dataset.emjGrid);

		this._loadState();

		this._on(document, 'click', (e) => this._onClick(e), true);
		this._on(document, 'keydown', (e) => {
			if (e.key === 'Escape' && this._pop) {
				e.stopPropagation();
				this._closePop();
			}
		}, true);

		this._observer = new MutationObserver((muts) => {
			if (this._applying || window.__emjActive !== this._token) return;
			const sb = document.querySelector('.sidebar');
			const hit = muts.some((m) => (sb && sb.contains(m.target)) || (m.target instanceof HTMLElement && m.target.closest('.sbf-pop')));
			if (hit) this._applyAll();
		});
		if (document.body) {
			this._observer.observe(document.body, { childList: true, subtree: true });
		}

		this._applyAll();
		setTimeout(() => { if (window.__emjActive === this._token) this._applyAll(); }, 300);
	}

	onUnload() {
		if (this._saveTimer) clearTimeout(this._saveTimer);
		if (this._observer) this._observer.disconnect();
		for (const [el, ev, fn, cap] of this._listeners) el.removeEventListener(ev, fn, cap);
		this._listeners = [];
		this._closePop();
		this._restoreAll();
	}

	_on(el, ev, fn, cap) {
		el.addEventListener(ev, fn, cap);
		this._listeners.push([el, ev, fn, cap]);
	}

	/* ── Synced storage ──────────────────────────────────────────────────── */

	_loadState() {
		let stored = null;
		try {
			const conf = this.getConfiguration() || {};
			stored = (conf.custom && conf.custom.emojiIcons) || null;
		} catch {}
		let mirror = null;
		try { mirror = JSON.parse(localStorage.getItem(LS_KEY) || 'null'); } catch {}

		let data = stored;
		if (!data || (mirror && (mirror.rev || 0) > (data.rev || 0))) data = mirror;
		data = data || { rev: 0, byKey: {} };

		this._rev = data.rev || 0;
		this._byKey = (data.byKey && typeof data.byKey === 'object') ? { ...data.byKey } : {};
		try { localStorage.setItem(LS_KEY, JSON.stringify({ rev: this._rev, byKey: this._byKey })); } catch {}
	}

	_touch() {
		this._rev = Math.max(this._rev, Date.now()) + 1;
		this._dirty = true;
		try { localStorage.setItem(LS_KEY, JSON.stringify({ rev: this._rev, byKey: this._byKey })); } catch {}
		if (this._saveTimer) clearTimeout(this._saveTimer);
		this._saveTimer = setTimeout(() => this._flush(), SAVE_DELAY);
	}

	async _flush() {
		this._saveTimer = null;
		if (!this._dirty) return;
		if (this._pop) {
			this._saveTimer = setTimeout(() => this._flush(), SAVE_DELAY);
			return;
		}
		this._dirty = false;
		try {
			const plugins = await this.data.getAllGlobalPlugins();
			const me = (plugins || []).find((p) => p.getGuid() === this.getGuid());
			if (!me) return;
			const conf = me.getConfiguration() || {};
			conf.custom = conf.custom || {};
			conf.custom.emojiIcons = { rev: this._rev, byKey: this._byKey };
			await me.saveConfiguration(conf);
		} catch {}
	}

	/* ── Sidebar rendering ───────────────────────────────────────────────── */

	_keyForElement(el) {
		if (el.matches('.sbf-hdr')) {
			const id = el.getAttribute('data-sbf-id');
			if (id) return 'sbf:' + id;
		}
		const guid = el.getAttribute('data-guid');
		if (guid) return 'guid:' + guid;
		const lbl = this._rawLabel(el);
		return lbl ? 'label:' + lbl : null;
	}

	_rawLabel(el) {
		const lblEl = el.querySelector('.sidebar-item-label, .sbf-name');
		if (!lblEl) return '';
		return lblEl.dataset.emjOrigText !== undefined ? lblEl.dataset.emjOrigText : (lblEl.textContent || '').trim();
	}

	_iconSlot(el) {
		if (el.matches('.sbf-hdr')) return el.querySelector('.sbf-icon');
		return el.querySelector('.sidebar-item-icon .ti, .sidebar-item-icon .emj-glyph, .sidebar-item-icon > span');
	}

	_applyOne(el) {
		const slot = this._iconSlot(el);
		if (!slot) return;
		const lblEl = el.querySelector('.sidebar-item-label, .sbf-name');
		const rawText = this._rawLabel(el);
		const key = this._keyForElement(el);

		let emoji = (key && this._byKey[key]) || null;
		let strippedText = null;

		if (rawText) {
			const m = rawText.match(LEADING_EMOJI_RE);
			if (m) {
				if (!emoji) emoji = m[1];
				if (emoji === m[1]) strippedText = m[2];
			} else {
				const mn = rawText.match(NUMBERED_EMOJI_RE);
				if (mn) {
					if (!emoji) emoji = mn[2];
					if (emoji === mn[2]) strippedText = mn[1] + ' ' + mn[3];
				}
			}
		}

		if (emoji) {
			if (slot.dataset.emjOrigClass === undefined) slot.dataset.emjOrigClass = slot.className;
			if (slot.dataset.emjApplied !== emoji || slot.textContent !== emoji) {
				const keep = slot.dataset.emjOrigClass
					.split(/\s+/)
					.filter((c) => c && c !== 'ti' && !c.startsWith('ti-') && c !== 'emj-glyph');
				keep.push('emj-glyph');
				slot.className = keep.join(' ');
				slot.textContent = emoji;
				slot.dataset.emjApplied = emoji;
			}
			if (lblEl) {
				if (strippedText !== null) {
					if (lblEl.dataset.emjOrigText === undefined) lblEl.dataset.emjOrigText = rawText;
					if (lblEl.textContent !== strippedText) lblEl.textContent = strippedText;
				} else if (lblEl.dataset.emjOrigText !== undefined) {
					lblEl.textContent = lblEl.dataset.emjOrigText;
					delete lblEl.dataset.emjOrigText;
				}
			}
		} else {
			this._restoreOne(el);
		}
	}

	_restoreOne(el) {
		const slot = this._iconSlot(el);
		if (slot && slot.dataset.emjOrigClass !== undefined) {
			slot.className = slot.dataset.emjOrigClass;
			slot.textContent = '';
			delete slot.dataset.emjOrigClass;
			delete slot.dataset.emjApplied;
		}
		const lblEl = el.querySelector('.sidebar-item-label, .sbf-name');
		if (lblEl && lblEl.dataset.emjOrigText !== undefined) {
			lblEl.textContent = lblEl.dataset.emjOrigText;
			delete lblEl.dataset.emjOrigText;
		}
	}

	_restoreAll() {
		this._applying = true;
		try {
			document.querySelectorAll('.sidebar-item, .sbf-hdr').forEach((el) => this._restoreOne(el));
		} finally {
			this._applying = false;
		}
	}

	_applyAll() {
		if (this._applying) return;
		this._applying = true;
		try {
			document.querySelectorAll('.sidebar--icons .sidebar-item').forEach((el) => {
				if (el.matches('.sidebar-item-heading, .sidebar-item-collsheading, .sidebar-item-divider, .sidebar-item-show-hidden-toggle')) return;
				this._applyOne(el);
			});
			document.querySelectorAll('.sidebar--icons .sbf-hdr').forEach((el) => this._applyOne(el));
			document.querySelectorAll('.sbf-pop .sbf-row').forEach((row) => {
				const txt = (row.lastElementChild?.textContent || '').trim();
				const slot = row.querySelector('.ti, .emj-glyph');
				if (!txt || !slot) return;
				let emoji = null;
				document.querySelectorAll('.sidebar--icons .sidebar-item[data-guid]').forEach((sbRow) => {
					if (!emoji && this._rawLabel(sbRow) === txt) {
						const k = this._keyForElement(sbRow);
						if (k && this._byKey[k]) emoji = this._byKey[k];
					}
				});
				if (emoji && slot.dataset.emjApplied !== emoji) {
					slot.className = 'emj-glyph';
					slot.textContent = emoji;
					slot.dataset.emjApplied = emoji;
				}
			});
		} finally {
			this._applying = false;
		}
	}

	/* ── Single universal gesture: Option (Alt) + Click on any sidebar item ── */

	_onClick(e) {
		if (this._pop && !this._pop.contains(e.target)) this._closePop();
		if (!e.altKey) return;
		const target = e.target instanceof HTMLElement ? e.target : null;
		if (!target) return;
		const row = target.closest('.sidebar--icons .sbf-hdr, .sidebar--icons .sidebar-item');
		if (!row || row.matches('.sidebar-item-heading, .sidebar-item-collsheading, .sidebar-item-divider')) return;
		const key = this._keyForElement(row);
		if (!key) return;
		e.preventDefault();
		e.stopPropagation();
		this._openPicker(key, this._rawLabel(row) || key, row);
	}

	_openPicker(key, title, anchorEl) {
		this._closePop();
		const pop = document.createElement('div');
		pop.className = 'emj-pop';
		this._pop = pop;

		const lbl = document.createElement('div');
		lbl.className = 'emj-pop-title';
		lbl.textContent = title;
		pop.appendChild(lbl);

		const top = document.createElement('div');
		top.className = 'emj-pop-top';

		const input = document.createElement('input');
		input.className = 'emj-pop-input';
		input.placeholder = 'Search 1,900+ emojis or paste…';
		top.appendChild(input);

		const resetBtn = document.createElement('button');
		resetBtn.className = 'emj-btn';
		resetBtn.textContent = 'Reset';
		resetBtn.addEventListener('click', (ev) => {
			ev.stopPropagation();
			delete this._byKey[key];
			this._touch();
			this._applyAll();
			this._closePop();
		});
		top.appendChild(resetBtn);
		pop.appendChild(top);

		const tabs = document.createElement('div');
		tabs.className = 'emj-tabs';
		pop.appendChild(tabs);

		const grid = document.createElement('div');
		grid.className = 'emj-grid';
		pop.appendChild(grid);

		const current = this._byKey[key] || null;
		const pick = (emoji) => {
			this._byKey[key] = emoji;
			this._touch();
			this._applyAll();
			this._closePop();
		};

		const tabEls = EMOJI_CATS.map(([catName, catIcon], idx) => {
			const tab = document.createElement('div');
			tab.className = 'emj-tab' + (idx === this._activeCat ? ' emj-tab-active' : '');
			tab.textContent = catIcon;
			tab.title = catName;
			tab.addEventListener('click', (ev) => {
				ev.stopPropagation();
				this._activeCat = idx;
				input.value = '';
				tabEls.forEach((t, i) => t.classList.toggle('emj-tab-active', i === idx));
				renderGrid('');
			});
			tabs.appendChild(tab);
			return tab;
		});

		const renderGrid = (q) => {
			grid.innerHTML = '';
			grid.scrollTop = 0;
			const raw = (q || '').trim();
			const ql = raw.toLowerCase();
			const frag = document.createDocumentFragment();
			let count = 0;

			if (raw && SINGLE_EMOJI_RE.test(raw)) {
				const direct = document.createElement('div');
				direct.className = 'emj-cell emj-active';
				direct.textContent = raw;
				direct.title = raw;
				direct.addEventListener('click', () => pick(raw));
				frag.appendChild(direct);
				count++;
			}

			if (ql) {
				// Search across ALL categories
				tabs.style.display = 'none';
				for (const [catName, , list] of EMOJI_CATS) {
					const catLow = catName.toLowerCase();
					for (const [em, name] of list) {
						if (name.includes(ql) || catLow.includes(ql) || em === raw) {
							const cell = document.createElement('div');
							cell.className = 'emj-cell' + (em === current ? ' emj-active' : '');
							cell.textContent = em;
							cell.title = name;
							cell.addEventListener('click', () => pick(em));
							frag.appendChild(cell);
							count++;
							if (count >= 200) break;
						}
					}
					if (count >= 200) break;
				}
			} else {
				tabs.style.display = '';
				const [, , list] = EMOJI_CATS[this._activeCat] || EMOJI_CATS[0];
				for (const [em, name] of list) {
					const cell = document.createElement('div');
					cell.className = 'emj-cell' + (em === current ? ' emj-active' : '');
					cell.textContent = em;
					cell.title = name;
					cell.addEventListener('click', () => pick(em));
					frag.appendChild(cell);
					count++;
				}
			}

			if (count === 0) {
				const empty = document.createElement('div');
				empty.className = 'emj-empty';
				empty.textContent = 'No matching emojis';
				frag.appendChild(empty);
			}
			grid.appendChild(frag);
		};
		renderGrid('');

		const hint = document.createElement('div');
		hint.className = 'emj-hint';
		hint.textContent = 'Tip: Ctrl+Cmd+Space to pick any system emoji, then Enter';
		pop.appendChild(hint);

		input.addEventListener('input', () => renderGrid(input.value));
		input.addEventListener('keydown', (ev) => {
			ev.stopPropagation();
			if (ev.key === 'Escape') { this._closePop(); return; }
			if (ev.key === 'Enter') {
				ev.preventDefault();
				const val = input.value.trim();
				if (val && SINGLE_EMOJI_RE.test(val)) { pick(val); return; }
				const first = grid.querySelector('.emj-cell');
				if (first) pick(first.textContent);
			}
		});

		document.body.appendChild(pop);
		const rect = anchorEl.getBoundingClientRect();
		pop.style.left = Math.min(window.innerWidth - 344, Math.max(12, rect.right + 8)) + 'px';
		pop.style.top = Math.min(window.innerHeight - 440, Math.max(12, rect.top)) + 'px';
		input.focus();
	}

	_closePop() {
		if (this._pop) {
			this._pop.remove();
			this._pop = null;
		}
	}
}
