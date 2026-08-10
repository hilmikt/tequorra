'use client';

import { useState } from 'react';
import Image from 'next/image';
import { projects } from '@/data/content';

export default function Projects() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section className="projects-section" id="work">
      <div className="wrap">
        <div className="projects-header">
          <div className="section-head">
            <div className="eyebrow">
              <span className="tri" aria-hidden="true" />
              {projects.eyebrow}
            </div>
            <h2>{projects.headline}</h2>
            <p>{projects.body}</p>
          </div>
          <div className="projects-count-badge">
            <span>{projects.items.length} PROJECTS</span>
          </div>
        </div>

        <div className="projects-grid" role="list">
          {projects.items.map((item) => {
            const showCustomImage = item.image && !failedImages[item.id];

            return (
              <a
                key={item.id}
                href={item.link}
                target={item.link.startsWith('http') ? '_blank' : '_self'}
                rel="noopener noreferrer"
                className="project-card"
                role="listitem"
              >
                {/* Top Visual Mockup Frame */}
                <div className="project-card-frame">
                  <div className="mockup-topbar">
                    <span className="mockup-dot red" />
                    <span className="mockup-dot yellow" />
                    <span className="mockup-dot green" />
                    <span className="mockup-url">{item.url}</span>
                  </div>

                  {showCustomImage ? (
                    <div className="mockup-img-wrap">
                      <Image
                        src={item.image}
                        alt={item.title}
                        width={600}
                        height={380}
                        className="project-frame-img"
                        onError={() => handleImageError(item.id)}
                        unoptimized
                      />
                    </div>
                  ) : null}

                  {(!showCustomImage || failedImages[item.id]) && (
                    <>
                      {item.type === 'growth' && (
                        <div className="mockup-growth">
                          <div className="mockup-growth-left">
                            <span className="mockup-eyebrow">THE GROWTH COMPANY</span>
                            <h4>Growth Shouldn&apos;t Depend on the Founder.</h4>
                            <p>The custom marketing, sales pipelines, and operations...</p>
                            <div className="mockup-btn-row">
                              <span className="mini-btn dark">A GROWTH CALL</span>
                              <span className="mini-btn outline">SEE HOW WE WORK</span>
                            </div>
                          </div>
                          <div className="mockup-growth-right">
                            <div className="mockup-brand-title">the growth company</div>
                            <div className="mockup-grid-2x2">
                              <div className="mockup-chip">
                                <strong>Systems</strong>
                                <span>NOT JUST ADVICE</span>
                              </div>
                              <div className="mockup-chip">
                                <strong>End-to-End</strong>
                                <span>STRATEGY TO EXECUTION</span>
                              </div>
                              <div className="mockup-chip">
                                <strong>Predictable</strong>
                                <span>REVENUE GROWTH</span>
                              </div>
                              <div className="mockup-chip">
                                <strong>Scalable</strong>
                                <span>OPERATING MODELS</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {item.type === 'axventures' && (
                        <div className="mockup-ax-body">
                          <div className="ax-header">
                            <span className="ax-logo-mark">AX</span>
                            <span className="ax-title-text">AX VENTURES</span>
                          </div>
                          <h4>Building High-Growth Digital Ventures</h4>
                          <div className="ax-grid">
                            <div className="ax-card">PORTFOLIO</div>
                            <div className="ax-card">INCUBATION</div>
                          </div>
                        </div>
                      )}

                      {item.type === 'kubz' && (
                        <div className="mockup-kubz-body">
                          <div className="kubz-header">
                            <span className="kubz-brand">KUBZ COWORKING</span>
                            <span className="kubz-pill">OPEN 24/7</span>
                          </div>
                          <h4>Premium Shared Workspaces & Private Suites</h4>
                          <div className="kubz-amenities">
                            <span>Flexible Desks</span>
                            <span>Private Offices</span>
                            <span>Event Space</span>
                          </div>
                        </div>
                      )}

                      {item.type === 'guidance' && (
                        <div className="mockup-guidance-body">
                          <div className="guidance-header">
                            <span className="guidance-brand">GUIDANCE ARC</span>
                            <span className="guidance-badge">ADVISORY</span>
                          </div>
                          <h4>Strategic Consulting & Executive Advisory</h4>
                          <div className="guidance-stats">
                            <div className="g-stat">
                              <strong>50+</strong>
                              <span>Advisory Clients</span>
                            </div>
                            <div className="g-stat">
                              <strong>98%</strong>
                              <span>Success Rate</span>
                            </div>
                          </div>
                        </div>
                      )}

                      {item.type === 'travelshopee' && (
                        <div className="mockup-travel-body">
                          <div className="travel-header">
                            <span className="travel-brand">THE TRAVEL SHOPEE</span>
                            <span className="travel-tag">CURATED TRIPS</span>
                          </div>
                          <h4>Discover Handpicked Global Destinations</h4>
                          <div className="travel-destinations">
                            <span className="dest-chip">🏝 Bali</span>
                            <span className="dest-chip">🏔 Swiss Alps</span>
                            <span className="dest-chip">⛩ Kyoto</span>
                          </div>
                        </div>
                      )}

                      {item.type === 'penumbra' && (
                        <div className="mockup-penumbra-body">
                          <div className="penumbra-header">
                            <span className="penumbra-logo">PENUMBRA</span>
                            <span className="penumbra-badge">ZK-PRIVACY PROTOTYPE</span>
                          </div>
                          <div className="penumbra-order-box">
                            <div className="p-row">
                              <span>INSTITUTIONAL ORDER FLOW</span>
                              <span className="p-status">ENCRYPTED</span>
                            </div>
                            <div className="p-metric">$48,500,000 Volume Privatized</div>
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>

                {/* Bottom Card Content */}
                <div className="project-card-content">
                  <div className="project-card-header">
                    <h3 className="project-card-title">{item.title}</h3>
                    <span className="project-card-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </div>
                  <p className="project-card-desc">{item.description}</p>
                  <div className="project-card-tags">
                    {item.tags.map((tag) => (
                      <span key={tag} className="project-card-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
