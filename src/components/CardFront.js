import React from 'react';
import './CardFront.css';
import Cake from './Cake';
import FlowerDecor from './FlowerDecor';

export default function CardFront() {
  return (
    <div className="cf-root">
      {/* Subtle grid texture */}
      <div className="cf-grid" />

      {/* Decorative flowers */}
      <FlowerDecor position="top-left" />
      <FlowerDecor position="top-right" />
      <FlowerDecor position="bottom-left" />
      <FlowerDecor position="bottom-right" />

      {/* Basketball accent */}
      <div className="cf-bball-ring cf-bball-tl" />
      <div className="cf-bball-ring cf-bball-br" />

      {/* Main content */}
      <div className="cf-content">
        <p className="cf-eyebrow">✦ for you ✦</p>
        <h1 className="cf-title">
          Happy birthday<br />
          <em>to the bestest mo</em>
        </h1>

        <div className="cf-cake-wrap">
          <Cake />
        </div>
      </div>
    </div>
  );
}
