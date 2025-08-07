#!/usr/bin/env node

/**
 * Bundle Health Monitor
 * Protects the exceptional 75% bundle reduction achievement
 * Monitors bundle sizes and prevents performance regression
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Bundle size thresholds (in KB) - based on current excellent performance
const BUNDLE_THRESHOLDS = {
  main: 130, // Current: ~120kB, threshold allows 10kB buffer
  reactVendor: 170, // Current: ~162kB
  uiVendor: 85, // Current: ~78kB
  utilsVendor: 125, // Current: ~115kB
  dataVendor: 30, // Current: ~26kB
  formsVendor: 5, // Current: ~0.04kB
  chartsVendor: 420, // Current: ~409kB (lazy loaded)
  contactSection: 30, // Current: ~23kB
  totalNonLazy: 510 // Total for immediately loaded bundles (current: ~502kB)
};

// Cultural preservation checks
const CULTURAL_REQUIREMENTS = [
  'Sacred Moments',
  'PKR',
  'Mehndi',
  'Nikah',
  'Walima'
];

/**
 * Parse build output to extract bundle information
 */
function parseBuildOutput(buildOutput) {
  const lines = buildOutput.split('\n');
  const bundles = {};
  let totalSize = 0;
  let totalGzipSize = 0;

  lines.forEach(line => {
    // Match bundle lines: dist/assets/filename.js    123.45 kB │ gzip: 67.89 kB
    const match = line.match(/dist\/assets\/(.+?)\.js\s+([0-9.]+)\s+kB.*gzip:\s+([0-9.]+)\s+kB/);
    if (match) {
      const [, filename, size, gzipSize] = match;
      const sizeKB = parseFloat(size);
      const gzipSizeKB = parseFloat(gzipSize);
      
      bundles[filename] = {
        size: sizeKB,
        gzipSize: gzipSizeKB,
        filename: filename
      };

      // Don't count lazy-loaded chunks in total for threshold calculation
      if (!filename.includes('charts-vendor') && 
          !filename.includes('AdminDashboard') &&
          !filename.includes('FilmReelPortfolio') &&
          !filename.includes('EnhancedServicesSection') &&
          !filename.includes('ScrollTriggeredAbout') &&
          !filename.includes('ClientSuccessStories') &&
          !filename.includes('ContactSection')) {
        totalSize += sizeKB;
        totalGzipSize += gzipSizeKB;
      }
    }
  });

  return { bundles, totalSize, totalGzipSize };
}

/**
 * Check bundle sizes against thresholds
 */
function checkBundleSizes(bundles) {
  const violations = [];
  
  Object.entries(bundles).forEach(([filename, bundle]) => {
    let threshold;
    
    // Determine threshold based on filename pattern
    if (filename.includes('index-')) {
      threshold = BUNDLE_THRESHOLDS.main;
    } else if (filename.includes('react-vendor')) {
      threshold = BUNDLE_THRESHOLDS.reactVendor;
    } else if (filename.includes('ui-vendor')) {
      threshold = BUNDLE_THRESHOLDS.uiVendor;
    } else if (filename.includes('utils-vendor')) {
      threshold = BUNDLE_THRESHOLDS.utilsVendor;
    } else if (filename.includes('data-vendor')) {
      threshold = BUNDLE_THRESHOLDS.dataVendor;
    } else if (filename.includes('forms-vendor')) {
      threshold = BUNDLE_THRESHOLDS.formsVendor;
    } else if (filename.includes('charts-vendor')) {
      threshold = BUNDLE_THRESHOLDS.chartsVendor;
    } else if (filename.includes('ContactSection')) {
      threshold = BUNDLE_THRESHOLDS.contactSection;
    }

    if (threshold && bundle.size > threshold) {
      violations.push({
        bundle: filename,
        size: bundle.size,
        threshold: threshold,
        excess: bundle.size - threshold
      });
    }
  });

  return violations;
}

/**
 * Check for cultural preservation in built files
 */
function checkCulturalPreservation() {
  const violations = [];
  
  try {
    // Check main bundle for cultural terms
    const distPath = path.join(process.cwd(), 'dist');
    if (!fs.existsSync(distPath)) {
      return ['Build directory not found - run npm run build first'];
    }

    const assetsPath = path.join(distPath, 'assets');
    const files = fs.readdirSync(assetsPath);
    
    // Find main bundle file
    const mainBundle = files.find(file => file.startsWith('index-') && file.endsWith('.js'));
    if (mainBundle) {
      const content = fs.readFileSync(path.join(assetsPath, mainBundle), 'utf8');
      
      CULTURAL_REQUIREMENTS.forEach(term => {
        if (!content.includes(term)) {
          violations.push(`Cultural term "${term}" not found in main bundle`);
        }
      });
    }
  } catch (error) {
    violations.push(`Cultural preservation check failed: ${error.message}`);
  }

  return violations;
}

/**
 * Generate performance report
 */
function generateReport(bundles, totalSize, totalGzipSize, violations, culturalViolations) {
  const report = {
    timestamp: new Date().toISOString(),
    bundleAnalysis: {
      totalBundles: Object.keys(bundles).length,
      totalSize: totalSize,
      totalGzipSize: totalGzipSize,
      bundles: bundles
    },
    thresholdViolations: violations,
    culturalViolations: culturalViolations,
    status: violations.length === 0 && culturalViolations.length === 0 ? 'PASS' : 'FAIL',
    recommendations: []
  };

  // Add recommendations based on violations
  if (violations.length > 0) {
    report.recommendations.push('Bundle size thresholds exceeded - consider code splitting or dependency optimization');
  }
  
  if (culturalViolations.length > 0) {
    report.recommendations.push('Cultural preservation requirements not met - verify Sacred Moments positioning');
  }

  if (totalSize > BUNDLE_THRESHOLDS.totalNonLazy) {
    report.recommendations.push(`Total bundle size (${totalSize.toFixed(2)}kB) exceeds threshold (${BUNDLE_THRESHOLDS.totalNonLazy}kB)`);
  }

  return report;
}

/**
 * Main monitoring function
 */
function monitorBundles() {
  console.log('🔍 Bundle Health Monitor - Protecting 75% Bundle Reduction Achievement');
  console.log('=' .repeat(70));

  try {
    // Run build and capture output
    console.log('Building project...');
    const buildOutput = execSync('npm run build', { encoding: 'utf8', stdio: 'pipe' });
    
    // Parse build output
    const { bundles, totalSize, totalGzipSize } = parseBuildOutput(buildOutput);
    
    // Check bundle sizes
    const violations = checkBundleSizes(bundles);
    
    // Check cultural preservation
    const culturalViolations = checkCulturalPreservation();
    
    // Generate report
    const report = generateReport(bundles, totalSize, totalGzipSize, violations, culturalViolations);
    
    // Display results
    console.log(`\n📊 Bundle Analysis:`);
    console.log(`   Total Bundles: ${report.bundleAnalysis.totalBundles}`);
    console.log(`   Total Size: ${totalSize.toFixed(2)}kB (${totalGzipSize.toFixed(2)}kB gzipped)`);
    console.log(`   Status: ${report.status === 'PASS' ? '✅ PASS' : '❌ FAIL'}`);

    if (violations.length > 0) {
      console.log(`\n⚠️  Bundle Size Violations:`);
      violations.forEach(v => {
        console.log(`   ${v.bundle}: ${v.size.toFixed(2)}kB (threshold: ${v.threshold}kB, excess: +${v.excess.toFixed(2)}kB)`);
      });
    }

    if (culturalViolations.length > 0) {
      console.log(`\n🌟 Cultural Preservation Violations:`);
      culturalViolations.forEach(v => {
        console.log(`   ${v}`);
      });
    }

    if (report.recommendations.length > 0) {
      console.log(`\n💡 Recommendations:`);
      report.recommendations.forEach(r => {
        console.log(`   • ${r}`);
      });
    }

    // Save report
    const reportPath = path.join(process.cwd(), 'bundle-health-report.json');
    fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
    console.log(`\n📄 Report saved to: ${reportPath}`);

    // Exit with appropriate code
    process.exit(report.status === 'PASS' ? 0 : 1);

  } catch (error) {
    console.error('❌ Bundle monitoring failed:', error.message);
    process.exit(1);
  }
}

// Run if called directly
if (require.main === module) {
  monitorBundles();
}

module.exports = { monitorBundles, parseBuildOutput, checkBundleSizes };
