<template>
  <div class="app-shell">
    <header class="topbar">
      <RouterLink to="/" class="brand">
        <span class="brand-mark">PL</span>
        <span>
          <strong>PhotoLearn</strong>
          <small>样片拆解与复刻卡片</small>
        </span>
      </RouterLink>
      <nav class="topbar-actions">
        <slot name="actions" />
      </nav>
    </header>
    <main>
      <slot />
    </main>
  </div>
</template>
