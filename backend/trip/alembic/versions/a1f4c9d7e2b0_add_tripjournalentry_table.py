"""add tripjournalentry table

Revision ID: a1f4c9d7e2b0
Revises: 4e444b9a3b35
Create Date: 2026-06-17 00:00:00.000000

"""

import sqlalchemy as sa
import sqlmodel.sql.sqltypes
from alembic import op

# revision identifiers, used by Alembic.
revision = "a1f4c9d7e2b0"
down_revision = "4e444b9a3b35"
branch_labels = None
depends_on = None


def upgrade():
    op.create_table(
        "tripjournalentry",
        sa.Column("id", sa.Integer(), nullable=False),
        sa.Column("title", sa.String(), nullable=True),
        sa.Column("text", sa.String(), nullable=True),
        sa.Column("dt", sa.Date(), nullable=True),
        sa.Column("created_at", sa.DateTime(), nullable=False),
        sa.Column("created_by", sa.String(), nullable=True),
        sa.Column("trip_id", sa.Integer(), nullable=False),
        sa.Column("image_id", sa.Integer(), nullable=True),
        sa.ForeignKeyConstraint(["created_by"], ["user.username"], ondelete="SET NULL"),
        sa.ForeignKeyConstraint(["trip_id"], ["trip.id"], ondelete="CASCADE"),
        sa.ForeignKeyConstraint(["image_id"], ["image.id"], ondelete="CASCADE"),
        sa.PrimaryKeyConstraint("id"),
    )
    op.create_index("ix_tripjournalentry_trip_id", "tripjournalentry", ["trip_id"])


def downgrade():
    op.drop_index("ix_tripjournalentry_trip_id", table_name="tripjournalentry")
    op.drop_table("tripjournalentry")
