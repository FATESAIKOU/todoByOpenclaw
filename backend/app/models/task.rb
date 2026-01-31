class Task < ApplicationRecord
  STATUSES = {
    pending: 0,
    in_progress: 1,
    done: 2
  }.freeze

  enum :status, STATUSES

  validates :title, presence: true, length: { maximum: 120 }
  validates :priority, inclusion: { in: 1..5 }

  scope :query, ->(term) {
    return all if term.blank?

    where("title ILIKE :term OR description ILIKE :term", term: "%#{term}%")
  }

  scope :with_status, ->(value) {
    return all if value.blank?

    status_value = if value.to_s.match?(/\A\d+\z/)
      value.to_i
    else
      statuses[value.to_s]
    end

    return none if status_value.nil?

    where(status: status_value)
  }
  scope :ordered, -> { order(created_at: :desc) }
end
