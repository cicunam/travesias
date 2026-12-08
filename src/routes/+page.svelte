<script>

	import { applyColor } from '#lib/utils/icons.js';

	import iMail from '../lib/assets/icons/mail.svg?raw';
	import iNote from '../lib/assets/icons/note.svg?raw';
	import iUsers from '../lib/assets/icons/users.svg?raw';

</script>
<!-- ==================== TITLE ==================== -->

<h1 class="title large heavy" style="margin: 32px 0;">Títulos<hr/></h1>


<!-- Predeterminado -->
<h1 class="title">Título: Predeterminado</h1>

<br/>

<!-- Huge -->
<h1 class="title huge heavy">Título: Enorme Heavy</h1>
<h1 class="title huge bold">Título: Enorme Bold</h1>
<h1 class="title huge semibold">Título: Enorme Semibold</h1>
<h1 class="title huge regular">Título: Enorme Regular</h1>
<h1 class="title huge default">Título: Enorme Default</h1>

<br/>

<!-- Large -->
<h1 class="title large heavy">Título: Grande Heavy</h1>
<h1 class="title large bold">Título: Grande Bold</h1>
<h1 class="title large semibold">Título: Grande Semibold</h1>
<h1 class="title large regular">Título: Grande Regular</h1>
<h1 class="title large default">Título: Grande Default</h1>

<br/>

<!-- Medium -->
<h1 class="title medium heavy">Título: Mediano Heavy</h1>
<h1 class="title medium bold">Título: Mediano Bold</h1>
<h1 class="title medium semibold">Título: Mediano Semibold</h1>
<h1 class="title medium regular">Título: Mediano Regular</h1>
<h1 class="title medium default">Título: Mediano Default</h1>

<br/>

<!-- Small -->
<h1 class="title small heavy">Título: Pequeño Heavy</h1>
<h1 class="title small bold">Título: Pequeño Bold</h1>
<h1 class="title small semibold">Título: Pequeño Semibold</h1>
<h1 class="title small regular">Título: Pequeño Regular</h1>
<h1 class="title small default">Título: Pequeño Default</h1>

<br/>

<!-- Tiny -->
<h1 class="title tiny heavy">Título: Diminuto Heavy</h1>
<h1 class="title tiny bold">Título: Diminuto Bold</h1>
<h1 class="title tiny semibold">Título: Diminuto Semibold</h1>
<h1 class="title tiny regular">Título: Diminuto Regular</h1>
<h1 class="title tiny default">Título: Diminuto Default</h1>

<br/>

<!-- ==================== TEXT ==================== -->

<h1 class="title large heavy" style="margin: 32px 0;">Texto<hr/></h1>


<!-- Predeterminado -->
<p class="text">Texto escrito con tipografía: Predeterminada</p>

<br/>

<!-- Large -->
<p class="text large heavy">Texto escrito con tipografía: Grande Heavy</p>
<p class="text large bold">Texto escrito con tipografía: Grande Bold</p>
<p class="text large semibold">Texto escrito con tipografía: Grande Semibold</p>
<p class="text large regular">Texto escrito con tipografía: Grande Regular</p>
<p class="text large default">Texto escrito con tipografía: Grande Default</p>

<br/>

<!-- Medium -->
<p class="text medium heavy">Texto escrito con tipografía: Mediana Heavy</p>
<p class="text medium bold">Texto escrito con tipografía: Mediana Bold</p>
<p class="text medium semibold">Texto escrito con tipografía: Mediana Semibold</p>
<p class="text medium regular">Texto escrito con tipografía: Mediana Regular</p>
<p class="text medium default">Texto escrito con tipografía: Mediana Default</p>

<br/>

<!-- Small -->
<p class="text small heavy">Texto escrito con tipografía: Pequeña Heavy</p>
<p class="text small bold">Texto escrito con tipografía: Pequeña Bold</p>
<p class="text small semibold">Texto escrito con tipografía: Pequeña Semibold</p>
<p class="text small regular">Texto escrito con tipografía: Pequeña Regular</p>
<p class="text small default">Texto escrito con tipografía: Pequeña Default</p>

<br/>

<!-- Tiny -->
<p class="text tiny heavy">Texto escrito con tipografía: Diminuta Heavy</p>
<p class="text tiny bold">Texto escrito con tipografía: Diminuta Bold</p>
<p class="text tiny semibold">Texto escrito con tipografía: Diminuta Semibold</p>
<p class="text tiny regular">Texto escrito con tipografía: Diminuta Regular</p>
<p class="text tiny default">Texto escrito con tipografía: Diminuta Default</p>

<h1 class="title large heavy" style="margin: 32px 0;">Botones<hr/></h1>


<div style="display: flex; flex-direction: column; align-items: flex-start; gap: 16px; margin: 16px 0;">
	<button class="button purple large pill">ETIQUETA</button>
	<button class="button black large">ETIQUETA</button>
	<button class="button transparent large">ETIQUETA</button>
	<button class="button black medium">Etiqueta</button>
	<button class="button blue medium">Etiqueta</button>
	<button class="button white medium">Etiqueta</button>
	<button class="button rose small">Etiqueta</button>
</div>

<h1 class="title large heavy" style="margin: 32px 0;">Casillas de verificación<hr/></h1>

<div style="display: flex; flex-direction: column; align-items: flex-start; gap: 16px; margin: 16px 0;">

	<input type="checkbox" class="checkbox rose" checked>
	<input type="checkbox" class="checkbox lime" checked>
	<input type="checkbox" class="checkbox blue" checked>
	<input type="checkbox" class="checkbox purple" checked>
	<input type="checkbox" class="checkbox cyan" checked>

</div>

<h1 class="title large heavy" style="margin: 32px 0;">Entrada de datos<hr/></h1>

<div style="display: flex; flex-direction: column; align-items: flex-start; gap: 16px; margin: 16px 0;">

	<input type="text" class="input" style:--icon={applyColor(iMail, '--color-muted-light')} placeholder="fulano@comunidad.unam.mx">
	<input type="text" class="input" style:--icon={applyColor(iNote, '--color-muted-light')} placeholder="Ej. 987654321">
	<input type="text" class="input" style:--icon={applyColor(iUsers, '--color-muted-light')} placeholder="Ej. Sofía Martínez Rodríguez">	

</div>

<h1 class="title large heavy" style="margin: 32px 0;">Etiquetas<hr/></h1>

<div style="display: flex; flex-direction: column; align-items: flex-start; gap: 16px; margin: 16px 0;">

	<!-- Etiqueta base -->
	<span class="label">Etiqueta</span>

	<span class="label rose">Etiqueta</span>
	<span class="label box rose">Etiqueta</span>
	<span class="label lime">Etiqueta</span>
	<span class="label box lime">Etiqueta</span>
	<span class="label blue">Etiqueta</span>
	<span class="label box blue">Etiqueta</span>
	<span class="label purple">Etiqueta</span>
	<span class="label box purple">Etiqueta</span>
	<span class="label cyan">Etiqueta</span>
	<span class="label box cyan">Etiqueta</span>

</div>

<h1 class="title large heavy" style="margin: 32px 0;">Lista de selección<hr/></h1>

<select class="select" style:--icon={applyColor(iUsers, '--color-muted-light')} placeholder="Selecciona un número">
	<option>Uno</option>
	<option>Dos</option>
	<option>Tres</option>
	<option>Cuatro</option>
	<option>Cinco</option>
</select>

<br/>
<br/>
<br/>
<br/>
<br/>
<br/>
<br/>
<br/>
<br/>
<br/>





