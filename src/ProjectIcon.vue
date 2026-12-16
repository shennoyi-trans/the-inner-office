<script setup>
defineProps({ project: { type: String, required: true } });
</script>

<template>
  <svg class="project-icon" viewBox="0 0 36 32" fill="#201744" aria-hidden="true" shape-rendering="crispEdges">
    <g v-if="project === 'metalks'">
      <!-- The two tails point back to the speakers. -->
      <path d="M16 10h15v2h2v2h2v10h-2v2h-2v1h1v3h-5v-1h-2v-2h-9v-2h-2V12h2z"/>
      <path fill="#8161e5" d="M16 12h14v1h2v2h1v8h-1v1h-2v1h-1v2h-2v-2H16z"/>
      <path fill="#b199ff" d="M21 12h9v1h2v2h1v6h-1v1h-2v1h-3v1h-6z"/>
      <path fill="#e3d6ff" d="M29 13h2v1h1v2h-1v-1h-2z"/>
      <path d="M6 3h16v1h2v2h2v2h1v9h-1v2h-2v2h-2v1h-9v2h-2v1H9v1H4v-3h1v-2H3v-2H1v-2H0V8h1V6h2V4h3z"/>
      <path fill="#a082fb" d="M6 5h16v1h2v2h1v9h-1v1h-2v2H11v2H9v1H7v-4H5v-1H3v-2H2V9h1V7h2V6h1z"/>
      <path fill="#d5bbff" d="M6 5h15v1h2v2h1v7h-1v1h-2v1H10v2H8v-2H5v-1H3V8h1V7h2z"/>
      <path fill="#fff2ff" d="M6 5h15v1H7v1H5v2H3V7h2V6h1z"/>
      <path fill="#57379e" d="M6 10h3v3H6zm6 0h3v3h-3zm6 0h3v3h-3z"/>
    </g>
    <g v-else-if="project === 'bible-talking'">
      <path d="M0 9h3V6h3V4h8v1h3v1h2V5h3V4h8v2h3v3h3v17H23v1h-2v1h-6v-1h-2v-1H0z"/>
      <path fill="#b65743" d="M2 11h32v13H22v1h-2v1h-4v-1h-2v-1H2z"/>
      <path fill="#efa44d" d="M3 10h30v12H21v1h-2v1h-2v-1h-2v-1H3z"/>
      <path fill="#ffce7c" d="M4 8h12v1h4V8h12v13H21v1h-2v1h-2v-1h-2v-1H4z"/>
      <path fill="#fff1b9" d="M5 7h2V6h6v1h3v1h1v13h-2v-1h-2v-1H7v1H5zm14 1h1V7h3V6h6v1h2v13h-2v-1h-6v1h-2v1h-2z"/>
      <path fill="#fffcdf" d="M5 7h2V6h6v1h3v1H7v1H5zm14 1h1V7h3V6h6v1h2v2h-2V8z"/>
      <path fill="#dfa262" d="M7 10h6v1h2v1h-2v-1H7zm0 4h6v1h2v1h-2v-1H7zm14-3h2v-1h6v1h-6v1h-2zm0 4h2v-1h6v1h-6v1h-2z"/>
      <path d="M22 22h6v9h-2v-1h-2v1h-2z"/>
      <path fill="#ff655f" d="M23 19h4v10h-1v-1h-2v1h-1z"/>
      <path fill="#ffad75" d="M23 19h1v7h-1z"/>
    </g>
    <g v-else>
      <path d="M13 0h3v2h4v2h1v4h-3V5h-4V4h-1z"/>
      <path d="M7 6h7v1h8V6h7v1h2v2h2v4h1v4h1v4h1v6h-2v2h-6v-1h-2v-2h-2v-2h-2v-1h-8v1h-2v2h-2v2H8v1H2v-2H0v-6h1v-4h1v-4h1V9h2V7h2z"/>
      <path fill="#47adab" d="M7 8h7v1h8V8h7v1h2v4h1v4h1v4h1v5h-2v1h-4v-2h-2v-2h-2v-2H12v2h-2v2H8v2H4v-1H2v-5h1v-4h1v-4h1V9h2z"/>
      <path fill="#87f0ce" d="M7 8h7v1h8V8h7v1h2v5h1v4h1v5h-1v1h-3v-1h-2v-2h-2v-2H11v2H9v2H7v1H3v-7h1v-4h1V9h2z"/>
      <path fill="#d6ffe8" d="M7 8h7v1H7v2H6v2H5V9h2zm15 0h7v1h2v2h-2v-1h-7z"/>
      <path fill="#333458" d="M8 11h3v3h3v3h-3v3H8v-3H5v-3h3zm8 6h2v1h-2zm3 0h2v1h-2zm4-2h3v1h1v3h-1v1h-3v-1h-1v-3h1zm5-4h3v1h1v3h-1v1h-3v-1h-1v-3h1z"/>
      <path fill="#ffce72" d="M23 16h3v3h-3z"/>
      <path fill="#ff819a" d="M28 12h3v3h-3z"/>
    </g>
  </svg>
</template>
