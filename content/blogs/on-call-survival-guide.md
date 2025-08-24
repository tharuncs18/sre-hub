---
title: "On-call Survival Guide"
date: "2024-01-15"
author: "THAVA Team"
excerpt: "Essential tips for handling production incidents and maintaining your sanity during on-call rotations."
tags: ["on-call", "incident-management", "mental-health"]
---

# On-call Survival Guide

Being on-call is one of the most challenging aspects of Site Reliability Engineering. You're responsible for maintaining system availability while dealing with the stress of potential 3 AM wake-up calls. This guide will help you not only survive but thrive during your on-call rotations.

## Preparation is Key

### 1. Know Your Systems
Before your on-call shift begins, ensure you understand:
- **Architecture diagrams**: Know how your services interconnect
- **Common failure modes**: Understand what typically breaks and why
- **Runbooks**: Have clear, actionable documentation for common issues
- **Escalation paths**: Know who to contact for different types of problems

### 2. Set Up Your Environment
- **Monitoring dashboards**: Bookmark critical dashboards
- **Alert channels**: Configure alerts on multiple devices
- **VPN access**: Ensure you can access internal systems remotely
- **Contact lists**: Keep emergency contacts readily available

## During Incidents

### Stay Calm and Follow Process
1. **Acknowledge the alert** within your SLA timeframe
2. **Assess the impact** - Is this customer-facing?
3. **Follow your runbooks** - Don't try to be a hero
4. **Document everything** - Your future self will thank you
5. **Communicate proactively** - Keep stakeholders informed

### The Golden Rules
- **Safety first**: Never make changes you're not confident about
- **Two-person rule**: For critical changes, get a second pair of eyes
- **Rollback is your friend**: When in doubt, revert to the last known good state

## Managing Stress

### Physical Health
- **Stay hydrated**: Keep water nearby during long incidents
- **Eat regularly**: Don't skip meals during stressful situations
- **Take breaks**: Step away briefly when possible to clear your mind

### Mental Health
- **It's not personal**: System failures are not a reflection of your worth
- **Learn from incidents**: Every outage is a learning opportunity
- **Share the burden**: Don't hesitate to escalate when needed

## Post-Incident Activities

### Immediate Actions
1. **Write a thorough incident report**
2. **Schedule a post-mortem meeting**
3. **Update runbooks** based on what you learned
4. **Create action items** to prevent similar issues

### Long-term Improvements
- **Automate repetitive tasks**: Reduce toil for future on-call engineers
- **Improve monitoring**: Add alerts for edge cases you discovered
- **Update documentation**: Keep runbooks current and accurate

## Building Resilience

### Personal Practices
- **Regular exercise**: Helps manage stress and improve sleep
- **Mindfulness**: Practice meditation or breathing exercises
- **Hobbies**: Maintain interests outside of work
- **Social connections**: Don't isolate yourself

### Team Practices
- **Fair rotation**: Ensure on-call duties are distributed equitably
- **Shadow rotations**: New team members should shadow experienced engineers
- **Regular retrospectives**: Discuss what's working and what isn't
- **Celebrate successes**: Acknowledge when incidents are handled well

## Common Pitfalls to Avoid

1. **Alert fatigue**: Too many false positives desensitize you to real issues
2. **Hero complex**: Trying to fix everything yourself leads to burnout
3. **Poor documentation**: Future you (and your teammates) need clear notes
4. **Ignoring patterns**: Recurring issues need permanent fixes, not band-aids

## Conclusion

On-call duty is challenging, but with proper preparation, clear processes, and good self-care practices, you can handle it effectively. Remember that being on-call is a shared responsibility - lean on your team, follow established procedures, and don't be afraid to escalate when necessary.

The goal isn't to be the hero who single-handedly saves the day. The goal is to maintain system reliability while preserving your own well-being and that of your team.

---

*Have your own on-call survival tips? Share them with the community in the comments below.*