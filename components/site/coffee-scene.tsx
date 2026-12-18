function Landscape() {
  return (
    <g clipPath="url(#window)">
      <rect width="600" height="450" fill="url(#sky)" />
      <circle className="sun" cx="386" cy="143" r="55" fill="#fff9dc" />
      <path fill="#eab787" d="M40 236 Q165 138 267 208 T512 172 L560 430H40Z" />
      <path fill="#d39770" d="M50 302 Q202 292 338 218 T560 203V430H50Z" />
      <path fill="#ac7054" d="M50 252 Q170 203 330 275 T560 250V430H50Z" />
      <path fill="#805240" d="M40 342 Q278 361 550 240V430H40Z" />
      <g className="clouds" fill="#fff7e9" opacity=".7">
        <path d="M127 142q32-3 53-14 22-11 47 0l55 10Z" />
        <path d="M392 183q40-3 63-14t94 13Z" />
      </g>
      <path className="birds" d="M259 119q8-1 14 6 4-9 14-11m7-21q6 0 10 4 3-6 8-7" fill="none" stroke="#945f43" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
}

function MokaPot() {
  return (
    <g>
      <path d="M232 211Q310 171 291 237L263 302" fill="none" stroke="#382722" strokeWidth="20" strokeLinecap="round" />
      <path d="M240 207Q301 181 294 229" fill="none" stroke="#765449" strokeWidth="4" />
      <path fill="#866550" d="M125 201L78 207Q106 218 135 274Z" />
      <path fill="#fff4db" d="M80 207L128 204 132 243Z" />
      <path fill="url(#metal)" d="M114 199H250L230 304 211 312H155L135 304Z" />
      <path fill="#fffbef" d="M132 202H157L165 310 139 302Z" />
      <path fill="#795241" opacity=".6" d="M207 201H236L226 302 199 311Z" />
      <path fill="#432d24" d="M174 180l-6-16q-2-7 14-7t14 7l-6 16Z" />
      <path fill="url(#metal)" stroke="#644536" strokeWidth="2" strokeLinejoin="round" d="M111 200L170 178H194L253 200Z" />
      <path fill="#fff9e6" d="M119 198L171 179H180L156 198Z" />
      <path fill="#412922" d="M136 304Q182 313 229 304V325H136Z" />
      <path fill="url(#copper)" d="M136 320Q182 329 229 320L251 405 222 415H144L114 405Z" />
      <path fill="#ffce94" opacity=".66" d="M140 322L164 325 156 413 126 406Z" />
      <path fill="#652f20" opacity=".62" d="M202 325L226 322 240 407 214 414Z" />
      <circle cx="186" cy="346" r="7" fill="#482e26" stroke="#efc19a" strokeWidth="3" />
      <path d="M116 404Q180 420 249 404" stroke="#492f26" strokeWidth="5" fill="none" />
    </g>
  );
}

function SleepingCat() {
  return (
    <g>
      <path className="cat-back" fill="url(#fur)" d="M300 384C288 256 393 219 469 275C530 321 536 415 454 424H323Z" />
      <g className="sleepy-head">
      <path fill="#372724" d="M276 342L272 284Q272 278 280 282L324 310Q346 305 366 312L411 288Q419 284 417 296L408 353C427 425 267 435 271 365Z" />
      <path fill="#b4715b" d="M282 294L308 316 286 328ZM407 301L400 333 379 318Z" />
      <path fill="#f7dfbb" d="M284 376Q327 376 337 348Q342 337 347 351Q358 377 395 377C384 417 299 418 284 376Z" />
      <g strokeLinecap="round" fill="none" strokeWidth="4">
        <path stroke="#f8d49e" d="M297 352q10 12 22 0m44 0q11 12 22 0" />
        <path stroke="#77432e" strokeWidth="2" d="M341 375q-7 9-13 2m13-2q6 9 13 2" />
        <path stroke="#291c1b" strokeWidth="2" d="M303 374l-43-7m44 14-42 3m118-10 41-8m-40 15 40 3" />
      </g>
      <path fill="#995746" d="M334 368q7-3 14 0l-7 8Z" />
      </g>
      <path fill="none" stroke="url(#tail)" strokeWidth="37" strokeLinecap="round" d="M494 351Q515 428 380 411" />
      <path fill="#f2d5ae" d="M403 394Q395 414 403 431L378 429C352 428 355 390 380 392Z" />
    </g>
  );
}

function Latte() {
  return (
    <g>
      <ellipse cx="261" cy="454" rx="109" ry="22" fill="#bc9275" />
      <ellipse cx="261" cy="449" rx="111" ry="21" fill="url(#china)" stroke="#fff7e7" strokeWidth="3" />
      <path d="M312 384C376 354 354 424 308 418" fill="none" stroke="#e9cdb1" strokeWidth="13" />
      <path fill="url(#china)" d="M189 372H329Q327 436 283 449H235Q192 439 189 372Z" />
      <ellipse cx="259" cy="372" rx="70" ry="19" fill="#fff9e9" />
      <ellipse cx="259" cy="373" rx="63" ry="14" fill="#854322" />
      <ellipse cx="259" cy="375" rx="58" ry="11" fill="#c78145" />
      <path fill="#fff0c8" d="M259 383C189 367 248 363 259 373C272 363 327 367 259 383Z" />
      <g fill="none" stroke="#fff9ea" strokeWidth="5" strokeLinecap="round">
        <path className="steam" d="M270 363C300 333 244 319 278 272" />
        <path className="steam" d="M241 361C207 324 276 311 230 264" />
        <path className="steam" d="M258 360C226 327 293 302 252 245" />
      </g>
    </g>
  );
}

export function CoffeeScene() {
  return (
    <svg className="coffee-scene w-full max-w-[610px] justify-self-center" viewBox="0 0 600 520" role="img" aria-label="A sleeping cat, a copper moka pot and a hot latte at sunrise">
      <defs>
        <clipPath id="window"><circle cx="301" cy="243" r="213" /></clipPath>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="#edbd93" /><stop offset=".48" stopColor="#ffe7b9" />
        </linearGradient>
        <linearGradient id="fur" x2=".4" y2=".9">
          <stop stopColor="#a86e51" /><stop offset=".46" stopColor="#53372e" /><stop offset="1" stopColor="#30211f" />
        </linearGradient>
        <linearGradient id="tail" x2="0" y2="1">
          <stop stopColor="#392724" /><stop offset="1" stopColor="#624033" />
        </linearGradient>
        <linearGradient id="metal">
          <stop stopColor="#b7997e" /><stop offset=".4" stopColor="#ffefd0" /><stop offset="1" stopColor="#684736" />
        </linearGradient>
        <linearGradient id="copper">
          <stop stopColor="#a45133" /><stop offset=".36" stopColor="#e39660" /><stop offset="1" stopColor="#733221" />
        </linearGradient>
        <linearGradient id="china">
          <stop stopColor="#efd3b7" /><stop offset=".22" stopColor="#fffbed" /><stop offset=".76" stopColor="#f5e4cc" /><stop offset="1" stopColor="#cfaa8c" />
        </linearGradient>
        <radialGradient id="wood">
          <stop stopColor="#bc7a4f" /><stop offset=".85" stopColor="#e4ab78" /><stop offset="1" stopColor="#f3cfa0" />
        </radialGradient>
        <filter id="soft" x="-50%" y="-100%" width="200%" height="300%"><feGaussianBlur stdDeviation="7" /></filter>
      </defs>
      <Landscape />
      <ellipse cx="300" cy="423" rx="281" ry="65" fill="#ad6744" />
      <ellipse cx="300" cy="416" rx="282" ry="65" fill="url(#wood)" />
      <g filter="url(#soft)" fill="#572819" opacity=".62">
        <ellipse cx="205" cy="410" rx="98" ry="14" />
        <ellipse cx="404" cy="417" rx="125" ry="18" />
        <ellipse cx="232" cy="460" rx="116" ry="14" />
      </g>
      <MokaPot />
      <g transform="translate(18 0)"><SleepingCat /></g>
      <g transform="translate(-42 0)"><Latte /></g>
    </svg>
  );
}
