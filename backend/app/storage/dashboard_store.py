import uuid

# store dashboards
DASHBOARDS = {}

def save_dashboard(sheets):
    dashboard_id = str(uuid.uuid4())

    DASHBOARDS[dashboard_id] = {
        "sheets": sheets
    }

    return dashboard_id


def get_dashboard(dashboard_id):
    return DASHBOARDS.get(dashboard_id)