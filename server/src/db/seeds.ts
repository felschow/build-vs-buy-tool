import { initializeDatabase, getDatabase, closeDatabase } from './database.js';

// Sample assessment data based on project specification
const sampleAssessments = [
  {
    // Sample 1: Cloud Infrastructure Platform - Build Recommendation
    client_name: 'Sample: Cloud Infrastructure Platform',
    consultant_name: 'Template',

    // Scores (1-5 scale)
    strategic_fit_score: 4,
    strategic_fit_notes: 'High strategic value with unique integration requirements. Custom infrastructure provides competitive advantage and aligns with long-term platform strategy.',

    cost_efficiency_score: 3,
    cost_efficiency_notes: 'Initial development cost higher than off-the-shelf, but 3-year TCO analysis shows 35% savings due to reduced licensing fees and better resource utilization.',

    governance_fit_score: 5,
    governance_fit_notes: 'Strong internal governance and compliance framework. Team has established CI/CD practices, infrastructure-as-code experience, and security protocols that support custom development.',

    integration_complexity_score: 4,
    integration_complexity_notes: 'High technical complexity with unique integration requirements. Team has strong cloud expertise and existing microservices architecture to handle complex integrations.',

    time_to_market_score: 2,
    time_to_market_notes: 'Longer timeline required for custom build. 9-month timeline is achievable with current team. MVP can be delivered in 6 months, but faster alternatives exist.',

    // Weights (default)
    strategic_fit_weight: 0.30,
    cost_efficiency_weight: 0.20,
    governance_fit_weight: 0.15,
    integration_complexity_weight: 0.15,
    time_to_market_weight: 0.20,

    // Calculated weighted score: (4*0.30) + (3*0.20) + (5*0.15) + (4*0.15) + (2*0.20) = 3.55
    weighted_score: 3.55,

    recommendation: 'Build',

    ai_rationale: 'Building a custom cloud infrastructure platform is strongly recommended based on the high strategic alignment (4/5) and excellent governance fit (5/5). The solution represents a core competitive differentiator that cannot be replicated with off-the-shelf products. While the initial investment is substantial, the 3-year TCO analysis demonstrates significant cost savings (3/5), and the team possesses the necessary expertise to handle complex integrations (4/5). The longer timeline (2/5) is acceptable given the strategic importance and phased delivery approach.',

    ai_next_steps: '1. Conduct detailed technical architecture review and create comprehensive design documents\n2. Establish project governance with bi-weekly steering committee meetings\n3. Set up development environment and CI/CD pipelines within 2 weeks\n4. Begin sprint planning for MVP features with 6-month delivery target\n5. Identify and procure any required infrastructure components (cloud credits, monitoring tools)\n6. Implement agile ceremonies: daily standups, sprint reviews, retrospectives\n7. Create risk mitigation plan for potential technical challenges\n8. Schedule monthly stakeholder demos to ensure alignment'
  },
  {
    // Sample 2: HR Management System - Buy Recommendation
    client_name: 'Sample: HR Management System',
    consultant_name: 'Template',

    // Scores (1-5 scale)
    strategic_fit_score: 2,
    strategic_fit_notes: 'Non-differentiating capability. Standard HR processes align well with industry best practices. No competitive advantage from custom development.',

    cost_efficiency_score: 4,
    cost_efficiency_notes: 'SaaS pricing very competitive at $12/user/month for 500 employees. Custom development estimated at $400K+ with ongoing maintenance costs. ROI strongly favors purchase.',

    governance_fit_score: 2,
    governance_fit_notes: 'Limited internal development resources focused on core business applications. No HR domain expertise in-house. Would require hiring specialized team and establishing new governance processes.',

    integration_complexity_score: 4,
    integration_complexity_notes: 'Standard HR functionality available in mature market solutions. Minimal customization needed beyond basic configuration and SSO integration. Commercial solutions offer pre-built integrations.',

    time_to_market_score: 5,
    time_to_market_notes: 'Urgent need to replace legacy system before year-end compliance deadline. Commercial solution can be deployed in 8-12 weeks vs 9-12 months for custom build.',

    // Weights (default)
    strategic_fit_weight: 0.30,
    cost_efficiency_weight: 0.20,
    governance_fit_weight: 0.15,
    integration_complexity_weight: 0.15,
    time_to_market_weight: 0.20,

    // Calculated weighted score: (2*0.30) + (4*0.20) + (2*0.15) + (4*0.15) + (5*0.20) = 3.10
    weighted_score: 3.10,

    recommendation: 'Buy',

    ai_rationale: 'Purchasing a commercial HR management system is the clear recommendation. All key factors point toward buying: minimal strategic value (2/5), limited internal governance capacity (2/5), but excellent cost-effectiveness (4/5), low integration complexity (4/5), and fast time to market (5/5). The urgent timeline further reinforces this decision, as commercial solutions can be deployed in 8-12 weeks compared to 9-12 months for custom development. The mature HR SaaS market offers proven solutions with comprehensive features, regular updates, and compliance support. Building custom would divert valuable development resources from strategic initiatives while providing no competitive advantage.',

    ai_next_steps: '1. Define detailed requirements document covering must-have vs nice-to-have features\n2. Create vendor evaluation scorecard with weighted criteria\n3. Issue RFP to shortlist of 4-5 leading HR SaaS providers (Workday, BambooHR, Namely, Gusto)\n4. Schedule product demonstrations and trial periods (2 weeks each)\n5. Conduct reference calls with 2-3 existing customers per vendor\n6. Evaluate integration capabilities with existing payroll and benefits systems\n7. Review security, compliance, and data privacy certifications\n8. Negotiate contract terms and pricing\n9. Plan implementation timeline targeting 8-week go-live\n10. Identify change management needs and communication strategy for organization'
  },
  {
    // Sample 3: Customer Analytics Platform - Hybrid Recommendation
    client_name: 'Sample: Customer Analytics Platform',
    consultant_name: 'Template',

    // Scores (1-5 scale)
    strategic_fit_score: 4,
    strategic_fit_notes: 'Core analytics engine is differentiating, but visualization and reporting layers are commodity. Hybrid approach leverages strengths of both. Proprietary algorithms provide competitive advantage.',

    cost_efficiency_score: 3,
    cost_efficiency_notes: 'Hybrid approach optimizes investment: build proprietary ML models (~$250K), license enterprise BI tool for visualization (~$50K/year). Balanced cost structure.',

    governance_fit_score: 4,
    governance_fit_notes: 'Strong data science team (4 ML engineers) for custom models with established governance. Limited front-end resources suggest leveraging commercial visualization tools with vendor governance.',

    integration_complexity_score: 3,
    integration_complexity_notes: 'Complex data processing and ML requirements. Proprietary algorithms provide competitive advantage, but standard BI components available commercially. Moderate integration effort needed between custom and commercial components.',

    time_to_market_score: 3,
    time_to_market_notes: 'Moderate timeline with phased delivery. Commercial BI tool provides quick wins (6-8 weeks) while custom analytics engine develops in parallel (5-6 months).',

    // Weights (default)
    strategic_fit_weight: 0.30,
    cost_efficiency_weight: 0.20,
    governance_fit_weight: 0.15,
    integration_complexity_weight: 0.15,
    time_to_market_weight: 0.20,

    // Calculated weighted score: (4*0.30) + (3*0.20) + (4*0.15) + (3*0.15) + (3*0.20) = 3.45
    weighted_score: 3.45,

    recommendation: 'Hybrid',

    ai_rationale: 'A hybrid approach is optimal for this customer analytics platform. The recommendation leverages the strengths of both build and buy strategies: build proprietary ML algorithms that provide competitive differentiation (strategic fit: 4/5, governance fit: 4/5), while purchasing commercial BI and visualization tools for standard functionality. This approach balances the moderate cost efficiency (3/5) and integration complexity (3/5) by focusing specialized data science talent on high-value custom components. The phased implementation allows quick wins through commercial tools while developing strategic capabilities in parallel. Cost optimization is achieved by avoiding reinventing commodity features while investing in genuine differentiators.',

    ai_next_steps: '1. BUILD TRACK - Custom Analytics Engine:\n   - Design ML model architecture for proprietary customer segmentation algorithms\n   - Set up data pipeline infrastructure and model training environment\n   - Begin development of core prediction models (3-month sprint)\n   - Establish MLOps practices for model deployment and monitoring\n\n2. BUY TRACK - Commercial BI Platform:\n   - Evaluate enterprise BI tools (Tableau, Power BI, Looker) focusing on API integration capabilities\n   - Select and procure BI platform license (target: 2 weeks)\n   - Deploy BI tool and create initial dashboards with existing data (6-8 weeks)\n   - Train business users on self-service reporting features\n\n3. INTEGRATION:\n   - Design API layer connecting custom ML models to BI visualization layer\n   - Implement data contracts and schema definitions\n   - Create unified authentication and access control\n   - Develop integration testing strategy\n\n4. GOVERNANCE:\n   - Establish architecture review board to manage build/buy boundaries\n   - Monitor vendor roadmap to identify opportunities to replace custom components\n   - Track TCO metrics for ongoing optimization decisions'
  }
];

/**
 * Seed the database with sample assessments
 */
function seedDatabase(): void {
  const db = getDatabase();

  try {
    console.log('Starting database seeding...\n');

    // Clear existing data
    const deleteStmt = db.prepare('DELETE FROM assessments');
    deleteStmt.run();
    console.log('Cleared existing assessment data');

    // Insert sample assessments
    const insertStmt = db.prepare(`
      INSERT INTO assessments (
        client_name,
        consultant_name,
        strategic_fit_score,
        strategic_fit_notes,
        cost_efficiency_score,
        cost_efficiency_notes,
        governance_fit_score,
        governance_fit_notes,
        integration_complexity_score,
        integration_complexity_notes,
        time_to_market_score,
        time_to_market_notes,
        strategic_fit_weight,
        cost_efficiency_weight,
        governance_fit_weight,
        integration_complexity_weight,
        time_to_market_weight,
        weighted_score,
        recommendation,
        ai_rationale,
        ai_next_steps
      ) VALUES (
        @client_name,
        @consultant_name,
        @strategic_fit_score,
        @strategic_fit_notes,
        @cost_efficiency_score,
        @cost_efficiency_notes,
        @governance_fit_score,
        @governance_fit_notes,
        @integration_complexity_score,
        @integration_complexity_notes,
        @time_to_market_score,
        @time_to_market_notes,
        @strategic_fit_weight,
        @cost_efficiency_weight,
        @governance_fit_weight,
        @integration_complexity_weight,
        @time_to_market_weight,
        @weighted_score,
        @recommendation,
        @ai_rationale,
        @ai_next_steps
      )
    `);

    // Insert all sample assessments
    const insertMany = db.transaction((assessments: typeof sampleAssessments) => {
      for (const assessment of assessments) {
        insertStmt.run(assessment);
      }
    });

    insertMany(sampleAssessments);

    console.log(`\nSuccessfully seeded ${sampleAssessments.length} sample assessments:`);

    // Display summary of seeded data
    const assessments = db.prepare('SELECT id, client_name, consultant_name, recommendation, weighted_score FROM assessments ORDER BY id').all();
    assessments.forEach((assessment: any) => {
      console.log(`  - ID ${assessment.id}: ${assessment.client_name} [${assessment.consultant_name}] (${assessment.recommendation}, Score: ${assessment.weighted_score.toFixed(2)})`);
    });

    console.log('\nDatabase seeding completed successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
    throw error;
  }
}

// Main execution
if (import.meta.url === `file://${process.argv[1]}`) {
  try {
    console.log('Initializing database...\n');
    initializeDatabase();
    seedDatabase();
  } catch (error) {
    console.error('Failed to seed database:', error);
    process.exit(1);
  } finally {
    closeDatabase();
  }
}

export { seedDatabase };
