import csv
import random
import os
from datetime import datetime, timedelta

def generate_datasets():
    base_dir = "data"
    task_dir = "Task-2-main/data"
    os.makedirs(base_dir, exist_ok=True)
    os.makedirs(task_dir, exist_ok=True)

    random.seed(42)
    now = datetime.now()

    # 1. Companies
    companies = []
    plans = ["Free", "Starter", "Growth", "Enterprise"]
    industries = ["FinTech", "HealthTech", "AI/ML", "E-commerce", "SaaS", "Cybersecurity"]
    for i in range(1, 51):
        created_at = (now - timedelta(days=random.randint(30, 365))).strftime("%Y-%m-%d %H:%M:%S")
        companies.append({
            "company_id": f"COMP-{i:03d}",
            "name": f"Company {i} Inc",
            "plan_type": random.choice(plans),
            "created_at": created_at,
            "is_verified": random.choice([True, True, True, False]),
            "industry": random.choice(industries)
        })

    # 2. Users
    users = []
    roles = ["Candidate", "Recruiter", "Admin", "Hiring_Manager"]
    for i in range(1, 201):
        created_at = (now - timedelta(days=random.randint(1, 180))).strftime("%Y-%m-%d %H:%M:%S")
        company_id = f"COMP-{random.randint(1, 50):03d}" if random.random() > 0.3 else ""
        users.append({
            "user_id": f"USR-{i:04d}",
            "email": f"user{i}@example.com",
            "role": random.choice(roles),
            "created_at": created_at,
            "company_id": company_id,
            "status": random.choice(["Active", "Active", "Active", "Suspended", "Pending"])
        })

    # 3. Jobs
    jobs = []
    titles = ["Senior Data Engineer", "Backend Developer", "ML Ops Engineer", "Product Manager", "UX Designer", "DevOps Engineer"]
    categories = ["Engineering", "Product", "Design", "Data & AI"]
    for i in range(1, 101):
        created_at = (now - timedelta(days=random.randint(5, 120))).strftime("%Y-%m-%d %H:%M:%S")
        salary_min = random.randint(80, 150) * 1000
        jobs.append({
            "job_id": f"JOB-{i:04d}",
            "company_id": f"COMP-{random.randint(1, 50):03d}",
            "title": random.choice(titles),
            "category": random.choice(categories),
            "status": random.choice(["Active", "Active", "Closed", "Draft"]),
            "created_at": created_at,
            "salary_min": salary_min,
            "salary_max": salary_min + random.randint(20, 60) * 1000
        })

    # 4. Applications
    applications = []
    app_statuses = ["Submitted", "Under_Review", "Interviewing", "Accepted", "Rejected"]
    for i in range(1, 501):
        applied_at = (now - timedelta(days=random.randint(1, 90))).strftime("%Y-%m-%d %H:%M:%S")
        applications.append({
            "application_id": f"APP-{i:05d}",
            "job_id": f"JOB-{random.randint(1, 100):04d}",
            "user_id": f"USR-{random.randint(1, 200):04d}",
            "status": random.choice(app_statuses),
            "applied_at": applied_at,
            "updated_at": applied_at,
            "screening_score": round(random.uniform(50.0, 99.5), 1)
        })

    # 5. Payments
    payments = []
    payment_methods = ["Credit_Card", "ACH", "Wire", "Stripe"]
    for i in range(1, 151):
        created_at = (now - timedelta(days=random.randint(1, 90))).strftime("%Y-%m-%d %H:%M:%S")
        amount = random.choice([299.0, 499.0, 1200.0, 2500.0, 5000.0])
        payments.append({
            "payment_id": f"PAY-{i:05d}",
            "company_id": f"COMP-{random.randint(1, 50):03d}",
            "amount": amount,
            "status": random.choice(["Completed", "Completed", "Completed", "Failed", "Pending"]),
            "payment_method": random.choice(payment_methods),
            "created_at": created_at,
            "transaction_fee": round(amount * 0.029 + 0.30, 2)
        })

    # 6. Sessions
    sessions = []
    devices = ["Desktop", "Mobile_iOS", "Mobile_Android", "Tablet"]
    for i in range(1, 601):
        start_time = now - timedelta(hours=random.randint(1, 720))
        duration = random.randint(30, 3600)
        end_time = start_time + timedelta(seconds=duration)
        sessions.append({
            "session_id": f"SES-{i:06d}",
            "user_id": f"USR-{random.randint(1, 200):04d}",
            "device_type": random.choice(devices),
            "start_time": start_time.strftime("%Y-%m-%d %H:%M:%S"),
            "end_time": end_time.strftime("%Y-%m-%d %H:%M:%S"),
            "duration_sec": duration,
            "pages_viewed": random.randint(1, 25)
        })

    # 7. System Logs
    services = ["auth-service", "job-engine", "application-gateway", "payment-service", "analytics-pipeline", "search-indexer"]
    log_levels = ["INFO", "INFO", "INFO", "WARN", "ERROR"]
    system_logs = []
    for i in range(1, 801):
        ts = (now - timedelta(minutes=random.randint(1, 43200))).strftime("%Y-%m-%d %H:%M:%S")
        lvl = random.choice(log_levels)
        resp_time = random.randint(15, 1200) if lvl != "ERROR" else random.randint(1000, 5000)
        status_code = 200 if lvl == "INFO" else (400 if lvl == "WARN" else random.choice([500, 502, 503, 504]))
        system_logs.append({
            "log_id": f"LOG-{i:06d}",
            "timestamp": ts,
            "service_name": random.choice(services),
            "level": lvl,
            "message": f"Operation processed with status {status_code}",
            "response_time_ms": resp_time,
            "status_code": status_code
        })

    # 8. Performance Logs
    endpoints = ["/api/v1/jobs", "/api/v1/applications", "/api/v1/auth/login", "/api/v1/payments/checkout", "/api/v1/analytics/metrics"]
    performance_logs = []
    for i in range(1, 301):
        ts = (now - timedelta(hours=i)).strftime("%Y-%m-%d %H:%M:%S")
        p50 = random.randint(20, 150)
        p95 = p50 + random.randint(80, 400)
        p99 = p95 + random.randint(150, 900)
        req_count = random.randint(500, 10000)
        err_count = int(req_count * random.uniform(0.001, 0.025))
        performance_logs.append({
            "perf_id": f"PERF-{i:05d}",
            "timestamp": ts,
            "endpoint": random.choice(endpoints),
            "p50_ms": p50,
            "p95_ms": p95,
            "p99_ms": p99,
            "error_count": err_count,
            "request_count": req_count
        })

    # 9. Metric Events
    metric_keys = ["REVENUE_DAILY", "APPLICATIONS_COUNT", "CONVERSION_RATE", "LATENCY_P95", "QUALITY_SCORE", "ERROR_RATE"]
    metric_events = []
    for i in range(1, 401):
        ts = (now - timedelta(hours=i * 2)).strftime("%Y-%m-%d %H:%M:%S")
        key = random.choice(metric_keys)
        val = round(random.uniform(10.0, 5000.0), 2)
        metric_events.append({
            "event_id": f"EVT-{i:06d}",
            "timestamp": ts,
            "metric_key": key,
            "metric_value": val,
            "dimension_source": "production-kinesis-stream",
            "status": "VALIDATED"
        })

    datasets = {
        "users.csv": (users, users[0].keys()),
        "jobs.csv": (jobs, jobs[0].keys()),
        "applications.csv": (applications, applications[0].keys()),
        "payments.csv": (payments, payments[0].keys()),
        "companies.csv": (companies, companies[0].keys()),
        "sessions.csv": (sessions, sessions[0].keys()),
        "system_logs.csv": (system_logs, system_logs[0].keys()),
        "performance_logs.csv": (performance_logs, performance_logs[0].keys()),
        "metric_events.csv": (metric_events, metric_events[0].keys()),
    }

    for filename, (data, fieldnames) in datasets.items():
        for target_path in [os.path.join(base_dir, filename), os.path.join(task_dir, filename)]:
            with open(target_path, "w", newline="") as f:
                writer = csv.DictWriter(f, fieldnames=fieldnames)
                writer.writeheader()
                writer.writerows(data)
    print("All CSV datasets successfully generated!")

if __name__ == "__main__":
    generate_datasets()
